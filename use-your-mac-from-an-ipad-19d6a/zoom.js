// Ported from Sill (Apache-2.0): iOSClient/StreamZoom.swift, ScrollMomentum in iOSClient/InputOverlay.swift
(function (root) {
  const MIN = 1, MAX = 5, WHOLE = 1.02;
  const clamp = (v, m) => Math.min(m, Math.max(-m, v));
  class StreamZoom {
    constructor() { this.reset(); this.pane = { w: 0, h: 0 }; }
    get zoomed() { return this.scale > MIN; }
    reset() { this.scale = 1; this.x = 0; this.y = 0; }
    pinch(factor, from, to, size) {
      if (!(size.w > 0 && size.h > 0 && factor > 0 && isFinite(factor))) return;
      this.pane = { ...size };
      const old = Math.max(MIN, this.scale), next = Math.min(MAX, Math.max(MIN, old * factor));
      if (next <= MIN + 0.001) return this.reset();
      const cx = size.w / 2, cy = size.h / 2, r = next / old;
      const rx = (to.x - cx) - (from.x - cx - this.x) * r, ry = (to.y - cy) - (from.y - cy - this.y) * r;
      this.scale = next;
      this.x = clamp(rx, size.w * (next - 1) / 2);
      this.y = clamp(ry, size.h * (next - 1) / 2);
    }
    settle() { if (this.scale < WHOLE) this.reset(); }
    resized(size) {
      if (!(size.w > 0 && size.h > 0)) return;
      const p = this.pane; this.pane = { ...size };
      if (!this.zoomed || !(p.w > 0 && p.h > 0) || (p.w === size.w && p.h === size.h)) return;
      this.x = clamp(this.x * size.w / p.w, size.w * (this.scale - 1) / 2);
      this.y = clamp(this.y * size.h / p.h, size.h * (this.scale - 1) / 2);
    }
    unzoomed(p, s) {
      if (!this.zoomed) return p;
      const cx = s.w / 2, cy = s.h / 2;
      return { x: cx + (p.x - cx - this.x) / this.scale, y: cy + (p.y - cy - this.y) / this.scale };
    }
    zoomedPoint(p, s) {
      if (!this.zoomed) return p;
      const cx = s.w / 2, cy = s.h / 2;
      return { x: cx + (p.x - cx) * this.scale + this.x, y: cy + (p.y - cy) * this.scale + this.y };
    }
  }
  class ScrollMomentum {
    start(vx, vy, onBegin, onStep, onEnd) {
      this.stop();
      if (!(Math.hypot(vx, vy) > 150)) return;
      this.onEnd = onEnd; onBegin(); onStep(vx / 60, vy / 60);
      let last = performance.now();
      const step = now => {
        const dt = Math.min((now - last) / 1000, 0.1);
        if (dt > 0) {
          last = now;
          const d = Math.pow(0.96, dt * 60); vx *= d; vy *= d;
          if (Math.hypot(vx, vy) / 60 < 0.3) return this.stop();
          onStep(vx * dt, vy * dt);
        }
        this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    }
    stop() {
      if (!this.raf) return;
      cancelAnimationFrame(this.raf); this.raf = 0;
      const e = this.onEnd; this.onEnd = null; if (e) e();
    }
  }
  root.StreamZoom = StreamZoom; root.ScrollMomentum = ScrollMomentum;
})(typeof window !== 'undefined' ? window : globalThis);
