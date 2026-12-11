// Webpack 63534
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    HEAD_REQUEST_KEY: function () {
      return u;
    },
    ROOT_SEGMENT_REQUEST_KEY: function () {
      return a;
    },
    appendSegmentRequestKeyPart: function () {
      return o;
    },
    convertSegmentPathToStaticExportFilename: function () {
      return c;
    },
    createSegmentRequestKeyPart: function () {
      return l;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let a = "",
    u = "/_head";
  function l(e) {
    if ("string" == typeof e) return "/_not-found" === e ? "_not-found" : s(e);
    let t = e[0];
    return "$" + e[2] + "$" + s(t);
  }
  function o(e, t, r) {
    return e + "/" + ("children" === t ? r : `@${s(t)}/${r}`);
  }
  let i = /^[a-zA-Z0-9\-_@]+$/;
  function s(e) {
    return i.test(e) ? e : "!" + btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function c(e) {
    return `__next${e.replace(/\//g, ".")}.txt`;
  }
};
export default factory;
