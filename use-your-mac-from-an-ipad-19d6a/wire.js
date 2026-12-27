// Message layout and kinds from Sill's Sources/StreamProtocol/StreamMessage.swift; the mailbox from
// Sources/SillHost/EncoderMailbox.swift (Apache-2.0).
(function (root) {
  const KIND = { parameterSets: 0, frame: 1, windowList: 2, thumbnail: 3, appIcon: 4, appList: 5, selectSource: 6,
    launchApp: 7, input: 8, viewport: 9, ping: 10, pong: 11, windowCommand: 15, hostSettings: 16, changeSettings: 17,
    macInfo: 18, goodbye: 22, hello: 23, macMenu: 24, pressMenuItem: 25, macPointer: 26, keyframeRequest: 44 };
  const HEADER = 14, enc = new TextEncoder(), dec = new TextDecoder();

  // kind(1) timestamp(8, seconds since 1970) keyframe(1) length(4) payload
  function serialize(kind, payload, key = false, ts = Date.now() / 1000) {
    if (payload == null) payload = new Uint8Array(0);
    else if (!(payload instanceof Uint8Array)) payload = enc.encode(JSON.stringify(payload));
    const out = new Uint8Array(HEADER + payload.length), v = new DataView(out.buffer);
    out[0] = kind; v.setFloat64(1, ts); out[9] = key ? 1 : 0; v.setUint32(10, payload.length);
    out.set(payload, HEADER);
    return out;
  }
  function parse(buf) {
    const v = new DataView(buf);
    if (buf.byteLength < HEADER || buf.byteLength !== HEADER + v.getUint32(10)) return null;
    const body = new Uint8Array(buf, HEADER);
    return { kind: v.getUint8(0), ts: v.getFloat64(1), key: v.getUint8(9) === 1, body, json: () => JSON.parse(dec.decode(body)) };
  }
  class Link {
    constructor(port, onMessage) {
      this.port = port; this.bytes = 0;
      port.onmessage = e => { const m = parse(e.data); if (m) onMessage(m); };
    }
    send(kind, payload, key, ts) {
      const d = serialize(kind, payload, key, ts);
      this.bytes += d.length; this.port.postMessage(d.buffer, [d.buffer]);
    }
    close() { this.port.onmessage = null; this.port.close(); }
  }

  // One frame inside the encoder, one waiting; a newer frame replaces the waiting one.
  class Mailbox {
    constructor() { this.inside = null; this.waiting = null; this.lastID = 0; this.lastPTS = -1; this.keyframeRequested = false; this.dropped = 0; }
    admit(frame, now) {
      if (!this.inside) return { id: this.letIn(now) };
      if (this.waiting) { this.dropped++; this.waiting.close && this.waiting.close(); }
      this.waiting = frame;
      return null;
    }
    letIn(now) { this.inside = { id: ++this.lastID, since: now }; return this.lastID; }
    handOver(pts) {
      if (pts <= this.lastPTS) pts = this.lastPTS + 1000;
      this.lastPTS = pts;
      const key = this.keyframeRequested; this.keyframeRequested = false;
      return { pts, key };
    }
    returned(id, now) {
      if (!this.inside || this.inside.id !== id) return null;
      this.inside = null;
      if (!this.waiting) return null;
      const frame = this.waiting; this.waiting = null;
      return { frame, id: this.letIn(now) };
    }
  }

  const CODECS = [
    { name: 'HEVC', codec: 'hvc1.1.6.L153.B0', hevc: { format: 'annexb' }, dec: 'hev1.1.6.L153.B0' },
    { name: 'H.264', codec: 'avc1.640033', avc: { format: 'annexb' } },
    { name: 'VP8', codec: 'vp8' },
    { name: 'VP9', codec: 'vp09.00.50.08' },
  ];
  let codecAt = 0;

  // Canvas in, encoded chunks out. Falls through the codecs the browser has, then to JPEG pictures.
  class PictureEncoder {
    constructor(out) { this.out = out; this.box = new Mailbox(); this.gen = 0; }
    async configure(w, h, bitrate, fps) {
      const gen = ++this.gen;
      this.shut(); this.ready = false; this.size = [w, h, bitrate, fps];
      let pick = null;
      if (typeof VideoEncoder !== 'undefined' && typeof VideoDecoder !== 'undefined') {
        for (; codecAt < CODECS.length; codecAt++) {
          const { name, dec: d, ...c } = CODECS[codecAt];
          const cfg = { ...c, width: w, height: h, bitrate, framerate: fps, latencyMode: 'realtime' };
          try {
            const [e, v] = await Promise.all([VideoEncoder.isConfigSupported(cfg), VideoDecoder.isConfigSupported({ codec: d || c.codec, codedWidth: w, codedHeight: h })]);
            if (e.supported && v.supported) { pick = { name, cfg, dec: d || c.codec }; break; }
          } catch (_) { }
        }
      }
      if (gen !== this.gen) return;
      this.box = new Mailbox(); this.box.keyframeRequested = true;
      this.outputs = 0; this.quality = Math.min(.92, .5 + Math.log2(bitrate / 4e6) * .1);
      this.name = pick ? pick.name : 'JPEG';
      if (pick) {
        this.enc = new VideoEncoder({
          output: chunk => {
            if (gen !== this.gen) return;
            this.outputs++;
            const b = new Uint8Array(chunk.byteLength); chunk.copyTo(b);
            this.out.frame(b, chunk.type === 'key', chunk.timestamp);
            this.back();
          },
          error: () => { if (gen === this.gen) { codecAt++; this.configure(...this.size); } },
        });
        this.enc.configure(pick.cfg);
      }
      this.out.parameterSets({ codec: pick ? pick.dec : 'jpeg', name: this.name, width: w, height: h });
      this.ready = true;
      this.out.restarted();
    }
    encode(canvas) {
      if (!this.ready) return;
      const now = performance.now(), pts = Math.round((performance.timeOrigin + now) * 1000);
      if (this.enc) {
        const f = new VideoFrame(canvas, { timestamp: pts });
        const slot = this.box.admit(f, now);
        if (slot) this.submit(f, slot.id);
      } else if (!this.box.inside) {
        const gen = this.gen, { id } = this.box.admit(null, now);
        canvas.toBlob(async b => {
          const u = new Uint8Array(await b.arrayBuffer());
          if (gen !== this.gen) return;
          this.out.frame(u, true, pts); this.box.returned(id, performance.now());
        }, 'image/jpeg', this.quality);
      }
    }
    submit(frame, id) {
      const { pts, key } = this.box.handOver(frame.timestamp);
      let f = frame;
      if (pts !== frame.timestamp) { f = new VideoFrame(frame, { timestamp: pts }); frame.close(); }
      try { this.enc.encode(f, { keyFrame: key }); } catch (_) { }
      f.close();
      this.inId = id;
    }
    back() {
      const next = this.box.returned(this.inId, performance.now());
      if (next) this.submit(next.frame, next.id);
    }
    // The watchdog: a frame the encoder skipped frees its place; an encoder that never answers is replaced.
    watch() {
      const i = this.box.inside; if (!this.enc || !i) return;
      const age = performance.now() - i.since;
      if (this.outputs === 0 && age > 3000) { codecAt++; this.configure(...this.size); }
      else if (this.outputs > 0 && age > 250 && this.enc.encodeQueueSize === 0) this.back();
    }
    requestKeyframe() { this.box.keyframeRequested = true; }
    shut() {
      if (this.box.waiting && this.box.waiting.close) this.box.waiting.close();
      this.box.waiting = null; this.box.inside = null;
      if (this.enc) { try { this.enc.close(); } catch (_) { } this.enc = null; }
    }
    stop() { this.gen++; this.ready = false; this.shut(); }
  }

  class PictureDecoder {
    constructor(onPicture, onBroken) { this.onPicture = onPicture; this.onBroken = onBroken; }
    configure(p) {
      this.stop(); this.jpeg = p.codec === 'jpeg'; this.needKey = true; this.params = p;
      if (this.jpeg) return;
      const d = this.dec = new VideoDecoder({
        output: f => { if (d === this.dec) this.onPicture(f, f.displayWidth, f.displayHeight); else f.close(); },
        error: () => { if (d === this.dec) { this.configure(p); this.onBroken(); } },
      });
      d.configure({ codec: p.codec, codedWidth: p.width, codedHeight: p.height, optimizeForLatency: true });
    }
    async feed(m) {
      if (this.jpeg) {
        const n = this.seq = (this.seq || 0) + 1;
        const b = await createImageBitmap(new Blob([m.body], { type: 'image/jpeg' }));
        if (n < (this.shown || 0)) return b.close();
        this.shown = n; this.onPicture(b, b.width, b.height); return;
      }
      if (!this.dec || (this.needKey && !m.key)) return;
      this.needKey = false;
      try { this.dec.decode(new EncodedVideoChunk({ type: m.key ? 'key' : 'delta', timestamp: Math.round(m.ts * 1e6), data: m.body })); }
      catch (_) { this.configure(this.params); this.onBroken(); }
    }
    stop() { if (this.dec) { const d = this.dec; this.dec = null; try { d.close(); } catch (_) { } } }
  }
  Object.assign(root, { KIND, Link, Mailbox, PictureEncoder, PictureDecoder, wire: { serialize, parse } });
})(typeof window !== 'undefined' ? window : globalThis);
