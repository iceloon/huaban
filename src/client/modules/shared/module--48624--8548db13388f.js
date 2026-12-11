// Webpack 48624
const factory = (e, t, r) => {
  r.d(t, { i: () => a });
  function a() {
    let e = globalThis.crypto;
    if ("function" == typeof e?.randomUUID) return e.randomUUID();
    let t = new Uint8Array(16);
    if ("function" == typeof e?.getRandomValues) e.getRandomValues(t);
    else for (let e = 0; e < t.length; e += 1) t[e] = Math.floor(256 * Math.random());
    ((t[6] = (15 & t[6]) | 64), (t[8] = (63 & t[8]) | 128));
    let r = Array.from(t, (e) => e.toString(16).padStart(2, "0"));
    return `${r.slice(0, 4).join("")}-${r.slice(4, 6).join("")}-${r.slice(6, 8).join("")}-${r.slice(8, 10).join("")}-${r.slice(10).join("")}`;
  }
};
export default factory;
