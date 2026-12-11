// Webpack 92681
const factory = (e, t, n) => {
  n.d(t, {
    B1: () => O,
    C0: () => d,
    Dz: () => v,
    Jx: () => s,
    LI: () => l,
    PG: () => g,
    RI: () => u,
    Sg: () => p,
    T9: () => o,
    TV: () => m,
    WJ: () => b,
    _3: () => f,
    bV: () => C,
    jk: () => i,
    lP: () => S,
    nI: () => P,
    qE: () => a,
    r_: () => r,
    sq: () => h,
    w7: () => y,
  });
  let r = ["top", "right", "bottom", "left"],
    i = Math.min,
    o = Math.max,
    l = Math.round,
    u = Math.floor,
    s = (e) => ({ x: e, y: e }),
    c = { left: "right", right: "left", bottom: "top", top: "bottom" };
  function a(e, t, n) {
    return o(e, i(t, n));
  }
  function f(e, t) {
    return "function" == typeof e ? e(t) : e;
  }
  function d(e) {
    return e.split("-")[0];
  }
  function p(e) {
    return e.split("-")[1];
  }
  function g(e) {
    return "x" === e ? "y" : "x";
  }
  function h(e) {
    return "y" === e ? "height" : "width";
  }
  function m(e) {
    let t = e[0];
    return "t" === t || "b" === t ? "y" : "x";
  }
  function v(e) {
    return g(m(e));
  }
  function y(e, t, n) {
    void 0 === n && (n = !1);
    let r = p(e),
      i = v(e),
      o = h(i),
      l =
        "x" === i
          ? r === (n ? "end" : "start")
            ? "right"
            : "left"
          : "start" === r
            ? "bottom"
            : "top";
    return (t.reference[o] > t.floating[o] && (l = C(l)), [l, C(l)]);
  }
  function b(e) {
    let t = C(e);
    return [E(e), t, E(t)];
  }
  function E(e) {
    return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
  }
  let x = ["left", "right"],
    w = ["right", "left"],
    R = ["top", "bottom"],
    T = ["bottom", "top"];
  function S(e, t, n, r) {
    let i = p(e),
      o = (function (e, t, n) {
        switch (e) {
          case "top":
          case "bottom":
            if (n) return t ? w : x;
            return t ? x : w;
          case "left":
          case "right":
            return t ? R : T;
          default:
            return [];
        }
      })(d(e), "start" === n, r);
    return (i && ((o = o.map((e) => e + "-" + i)), t && (o = o.concat(o.map(E)))), o);
  }
  function C(e) {
    let t = d(e);
    return c[t] + e.slice(t.length);
  }
  function P(e) {
    var t, n, r, i;
    return "number" != typeof e
      ? {
          top: null != (t = e.top) ? t : 0,
          right: null != (n = e.right) ? n : 0,
          bottom: null != (r = e.bottom) ? r : 0,
          left: null != (i = e.left) ? i : 0,
        }
      : { top: e, right: e, bottom: e, left: e };
  }
  function O(e) {
    let { x: t, y: n, width: r, height: i } = e;
    return { width: r, height: i, top: n, left: t, right: t + r, bottom: n + i, x: t, y: n };
  }
};
export default factory;
