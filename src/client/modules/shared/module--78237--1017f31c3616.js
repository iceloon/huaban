// Webpack 78237
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    DEFAULT_SEGMENT_KEY: function () {
      return s;
    },
    NOT_FOUND_SEGMENT_KEY: function () {
      return c;
    },
    PAGE_SEGMENT_KEY: function () {
      return i;
    },
    computeSelectedLayoutSegment: function () {
      return o;
    },
    getSegmentValue: function () {
      return a;
    },
    getSelectedLayoutSegmentPath: function () {
      return function e(t, r, n = !0, u = []) {
        let l;
        if (n) l = t[1][r];
        else {
          let e = t[1];
          l = e.children ?? Object.values(e)[0];
        }
        if (!l) return u;
        let o = a(l[0]);
        return o && o !== i ? (u.push(o), e(l, r, !1, u)) : u;
      };
    },
    isGroupSegment: function () {
      return u;
    },
    isParallelRouteSegment: function () {
      return l;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  function a(e) {
    return Array.isArray(e) ? e[1] : e;
  }
  function u(e) {
    return "(" === e[0] && e.endsWith(")");
  }
  function l(e) {
    return e.startsWith("@") && "@children" !== e;
  }
  function o(e, t) {
    if (!e || 0 === e.length) return null;
    let r = "children" === t ? e[0] : e[e.length - 1];
    return r === s ? null : r;
  }
  let i = "__PAGE__",
    s = "__DEFAULT__",
    c = "/_not-found";
};
export default factory;
