// Webpack 60614
const factory = (e, t) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    createReactBrowserBailoutReason: function () {
      return a;
    },
    getReactBrowserBailoutReason: function () {
      return l;
    },
    isNextBrowserBailoutError: function () {
      return u;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let o = Symbol.for("next.browser-bailout-reason");
  function a(e) {
    return { $$typeof: o, reason: e };
  }
  function l(e) {
    let t = e?.cause;
    return t?.$$typeof === o ? t.reason : void 0;
  }
  function u(e) {
    return void 0 !== l(e);
  }
};
export default factory;
