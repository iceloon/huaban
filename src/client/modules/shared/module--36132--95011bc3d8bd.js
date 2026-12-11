// Webpack 36132
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    computeCacheBustingSearchParam: function () {
      return c;
    },
    computeLegacyCacheBustingSearchParam: function () {
      return f;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(83180),
    l = new TextEncoder();
  function o(e) {
    return void 0 === e ? "0" : Array.isArray(e) ? e.join(",") : e;
  }
  function i(e, t, r, n) {
    return (void 0 === e || "0" === e) && void 0 === t && void 0 === r && void 0 === n
      ? null
      : [e ?? "0", o(t), o(r), o(n)].join(",");
  }
  async function s(e) {
    var t = new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", l.encode(e))).subarray(
      0,
      12,
    );
    let r = "";
    for (let e = 0; e < t.length; e++) r += String.fromCharCode(t[e]);
    return btoa(r).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async function c(e, t, r, n) {
    let a = i(e, t, r, n);
    return null === a ? "" : s(a);
  }
  function f(e, t, r, n) {
    let a = i(e, t, r, n);
    return null === a ? "" : (0, u.hexHash)(a);
  }
};
export default factory;
