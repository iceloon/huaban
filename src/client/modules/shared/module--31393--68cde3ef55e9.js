// Webpack 31393
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    assign: function () {
      return i;
    },
    getRenderedSearch: function () {
      return a;
    },
    searchParamsToUrlQuery: function () {
      return u;
    },
    urlQueryToSearchParams: function () {
      return o;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  function a(e) {
    let t = [];
    for (let r in e) {
      let n = e[r];
      if (null != n)
        if (Array.isArray(n))
          for (let e of n) t.push(`${encodeURIComponent(r)}=${encodeURIComponent(String(e))}`);
        else t.push(`${encodeURIComponent(r)}=${encodeURIComponent(String(n))}`);
    }
    return 0 === t.length ? "" : "?" + t.join("&");
  }
  function u(e) {
    let t = {};
    for (let [r, n] of e.entries()) {
      let e = t[r];
      void 0 === e ? (t[r] = n) : Array.isArray(e) ? e.push(n) : (t[r] = [e, n]);
    }
    return t;
  }
  function l(e) {
    return "string" == typeof e
      ? e
      : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
        ? ""
        : String(e);
  }
  function o(e) {
    let t = new URLSearchParams();
    for (let [r, n] of Object.entries(e))
      if (Array.isArray(n)) for (let e of n) t.append(r, l(e));
      else t.set(r, l(n));
    return t;
  }
  function i(e, ...t) {
    for (let r of t) {
      for (let t of r.keys()) e.delete(t);
      for (let [t, n] of r.entries()) e.append(t, n);
    }
    return e;
  }
};
export default factory;
