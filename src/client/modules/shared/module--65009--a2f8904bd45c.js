// Webpack 65009
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { A: () => a });
  var r = n(16038);
  let i = null,
    o = {
      area: [16384, 14188, 11402, 11180, 10836, 8192, 4096],
      height: [8388607, 65535, 32767, 16384, 8192, 4096],
      width: [4194303, 65535, 32767, 16384, 8192, 4096],
    };
  function s(e) {
    let t = (0, r.jL)().createElement("canvas");
    ((t.width = 1), (t.height = 1));
    let n = t.getContext("2d");
    for (let i of o[e]) {
      let o = "height" === e ? 1 : i,
        s = "width" === e ? 1 : i,
        a = (0, r.jL)().createElement("canvas");
      ((a.width = o),
        (a.height = s),
        a.getContext("2d").fillRect(o - 1, s - 1, 1, 1),
        n.drawImage(a, o - 1, s - 1, 1, 1, 0, 0, 1, 1));
      let l = 0 !== n.getImageData(0, 0, 1, 1).data[3];
      if (((a.width = 0), (a.height = 0), l)) {
        if (((t.width = 0), (t.height = 0), "area" === e)) return i * i;
        return i;
      }
    }
    throw ((t.width = 0), (t.height = 0), Error("Failed to determine maximum canvas dimension"));
  }
  function a(e, t) {
    if (e <= 8192 && t <= 8192 && e * t <= 0x1000000) return [e, t];
    let {
        maxWidth: n,
        maxHeight: r,
        maxArea: o,
      } = (i || (i = { maxWidth: s("width"), maxHeight: s("height"), maxArea: s("area") }), i),
      a = e / t;
    if ((e > n && (t = (e = n) / a), t > r && (e = (t = r) * a), e * t > o)) {
      let n = Math.sqrt(o / (e * t));
      ((e *= n), (t *= n));
    }
    return [e, t];
  }
};
export default factory;
