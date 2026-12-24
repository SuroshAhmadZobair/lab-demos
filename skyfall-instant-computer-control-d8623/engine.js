// Loads the compiled Skyfall decision code and gives it the few system calls it asks for.
(function (root) {
  function wasi(mem) {
    const dv = () => new DataView(mem().buffer), u8 = () => new Uint8Array(mem().buffer);
    const zero2 = (a, b) => { dv().setUint32(a, 0, true); dv().setUint32(b, 0, true); return 0; };
    const f = {
      args_get: () => 0, args_sizes_get: zero2, environ_get: () => 0, environ_sizes_get: zero2,
      clock_res_get: (_, p) => { dv().setBigUint64(p, 1000n, true); return 0; },
      clock_time_get: (id, _, p) => {
        const ms = id === 0 ? Date.now() : performance.now();
        dv().setBigUint64(p, BigInt(Math.round(ms * 1e6)), true); return 0;
      },
      random_get: (p, n) => { for (let i = 0; i < n; i += 65536) crypto.getRandomValues(u8().subarray(p + i, p + Math.min(n, i + 65536))); return 0; },
      fd_write: (fd, iov, n, out) => {
        let t = 0, s = "";
        for (let i = 0; i < n; i++) { const p = dv().getUint32(iov + 8 * i, true), l = dv().getUint32(iov + 8 * i + 4, true); s += new TextDecoder().decode(u8().slice(p, p + l)); t += l; }
        if (s.trim()) console.warn("engine:", s.trim()); dv().setUint32(out, t, true); return 0;
      },
      proc_exit: (c) => { throw new Error("engine stopped: " + c); },
      sched_yield: () => 0,
    };
    // No files, no sockets: 44 is "no such file", 8 is "bad file".
    return new Proxy(f, { get: (t, k) => t[k] || (String(k).startsWith("path_") ? () => 44 : () => 8) });
  }
  async function start(bytes) {
    let x; const w = wasi(() => x.memory);
    const module = await WebAssembly.compile(bytes), imports = {};
    for (const i of WebAssembly.Module.imports(module)) (imports[i.module] ||= {})[i.name] = w[i.name];
    x = (await WebAssembly.instantiate(module, imports)).exports;
    if (x._initialize) x._initialize();
    return function call(msg) {
      const b = new TextEncoder().encode(JSON.stringify(msg)), p = x.sf_alloc(b.length);
      new Uint8Array(x.memory.buffer, p, b.length).set(b);
      const r = x.sf_call(p, b.length), n = new DataView(x.memory.buffer).getUint32(r, true);
      const s = new TextDecoder().decode(new Uint8Array(x.memory.buffer, r + 4, n));
      x.sf_free(p); x.sf_free(r); return JSON.parse(s);
    };
  }
  root.startSkyfall = start;
})(typeof window === "undefined" ? globalThis : window);
