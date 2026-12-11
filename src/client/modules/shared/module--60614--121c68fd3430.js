// Webpack 60614
const factory = (e, t) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    createReactBrowserBailoutReason: function () {
      return s;
    },
    getReactBrowserBailoutReason: function () {
      return a;
    },
    isNextBrowserBailoutError: function () {
      return o;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let i = Symbol.for("next.browser-bailout-reason");
  function s(e) {
    return { $$typeof: i, reason: e };
  }
  function a(e) {
    let t = e?.cause;
    return t?.$$typeof === i ? t.reason : void 0;
  }
  function o(e) {
    return void 0 !== a(e);
  }
};
export default factory;
