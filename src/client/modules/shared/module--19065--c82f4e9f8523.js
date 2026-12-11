// Webpack 19065
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { XN: () => u, q1: () => l });
  var r = n(24167),
    i = n(13982),
    o = n(65009),
    s = n(11421),
    a = n(16038);
  async function l(e, t) {
    let {
      type: n,
      width: i,
      height: l,
      quality: u = 1,
      pixelRatio: h = 2,
      trimPadding: p = 0,
      scale: f = 1,
    } = t;
    if (i <= 0 || l <= 0) return null;
    let [g, m] = (0, o.A)(i * h, l * h);
    ((g = Math.floor(g)), (m = Math.floor(m)));
    let y = g / i,
      b = await d(e, g, m);
    if (!b) return null;
    let x =
        p > 0
          ? (function (e, t) {
              let n = e.width,
                r = e.height,
                i = c(e, t);
              if (!i) return { canvas: e, width: n, height: r };
              let { cropLeft: o, cropTop: s, cropRight: l, cropBottom: d } = i,
                u = l - o,
                h = d - s,
                p = (0, a.jL)().createElement("canvas");
              return (
                (p.width = u),
                (p.height = h),
                p.getContext("2d").drawImage(e, o, s, u, h, 0, 0, u, h),
                { canvas: p, width: u, height: h }
              );
            })(b, p * f * y)
          : { canvas: b, width: g, height: m },
      v = await new Promise((e) =>
        x.canvas.toBlob(
          (t) => {
            ((!t || s.bG.throwToBlob.get()) && e(null), e(t));
          },
          "image/" + n,
          u,
        ),
      );
    return v
      ? {
          blob:
            "png" === n
              ? r.ZA.setPhysChunk(new DataView(await v.arrayBuffer()), y, { type: "image/" + n })
              : v,
          width: x.width / y,
          height: x.height / y,
        }
      : null;
  }
  async function d(e, t, n) {
    let o = await r.Sm.blobToDataUrl(new Blob([e], { type: "image/svg+xml" }));
    return new Promise((e) => {
      let s = (0, r._V)();
      ((s.crossOrigin = "anonymous"),
        (s.onload = async () => {
          i.Y.isSafari && (await (0, r.yy)(250));
          let o = (0, a.jL)().createElement("canvas"),
            l = o.getContext("2d");
          ((o.width = t),
            (o.height = n),
            (l.imageSmoothingEnabled = !0),
            (l.imageSmoothingQuality = "high"),
            l.drawImage(s, 0, 0, t, n),
            e(o));
        }),
        (s.onerror = () => {
          e(null);
        }),
        (s.src = o));
    });
  }
  function c(e, t) {
    let n,
      r = e.width,
      i = e.height,
      o = e.getContext("2d"),
      s = Math.ceil(t);
    if (s <= 0 || 2 * s >= r || 2 * s >= i) return null;
    try {
      n = o.getImageData(0, 0, r, i);
    } catch {
      return null;
    }
    let a = n.data,
      l = a[0],
      d = a[1],
      c = a[2],
      u = a[3],
      h = 0 === u;
    function p(e) {
      if (h) return a[e + 3] > 0;
      {
        if (a[e + 3] !== u) return !0;
        let t = a[e],
          n = a[e + 1],
          r = a[e + 2];
        return t !== l || n !== d || r !== c;
      }
    }
    let f = r - s,
      g = i - s,
      m = s;
    for (let e = 0; e < s; e++) {
      let t = !1;
      for (let n = 0; n < r; n++)
        if (p((e * r + n) * 4)) {
          t = !0;
          break;
        }
      if (t) {
        m = e;
        break;
      }
    }
    let y = g;
    for (let e = i - 1; e >= g; e--) {
      let t = !1;
      for (let n = 0; n < r; n++)
        if (p((e * r + n) * 4)) {
          t = !0;
          break;
        }
      if (t) {
        y = e + 1;
        break;
      }
    }
    let b = s;
    for (let e = 0; e < s; e++) {
      let t = !1;
      for (let n = m; n < y; n++)
        if (p((n * r + e) * 4)) {
          t = !0;
          break;
        }
      if (t) {
        b = e;
        break;
      }
    }
    let x = f;
    for (let e = r - 1; e >= f; e--) {
      let t = !1;
      for (let n = m; n < y; n++)
        if (p((n * r + e) * 4)) {
          t = !0;
          break;
        }
      if (t) {
        x = e + 1;
        break;
      }
    }
    return 0 === b && 0 === m && x === r && y === i
      ? null
      : { cropLeft: b, cropTop: m, cropRight: x, cropBottom: y };
  }
  async function u(e, t) {
    let { width: n, height: r, trimPadding: i, scale: s } = t;
    if (i <= 0) return null;
    let [a, l] = (0, o.A)(n, r);
    if (((a = Math.floor(a)), (l = Math.floor(l)), a <= 0 || l <= 0)) return null;
    let u = await d(e, a, l);
    if (!u) return null;
    let h = c(u, i * s * (a / n));
    if (!h) return null;
    let { cropLeft: p, cropTop: f, cropRight: g, cropBottom: m } = h,
      y = new DOMParser().parseFromString(e, "image/svg+xml").documentElement,
      b = y.getAttribute("viewBox");
    if (!b) return null;
    let [x, v, w, S] = b.split(/\s+/).map(Number),
      k = x + (p / a) * w,
      C = v + (f / l) * S,
      T = ((g - p) / a) * w,
      P = ((m - f) / l) * S,
      E = T * s,
      _ = P * s;
    return (
      y.setAttribute("viewBox", `${k} ${C} ${T} ${P}`),
      y.setAttribute("width", String(E)),
      y.setAttribute("height", String(_)),
      { svg: new XMLSerializer().serializeToString(y), width: E, height: _ }
    );
  }
};
export default factory;
