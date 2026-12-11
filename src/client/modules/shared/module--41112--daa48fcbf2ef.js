// Webpack 41112
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "BailoutToCSRForNextDynamic", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = r(12115),
    i = r(47650);
  r(1980);
  let s = r(60614).createReactBrowserBailoutReason.bind(null, "next/dynamic");
  function a({ children: e }) {
    return ((0, n.use)((0, i.browser)(s)), e);
  }
};
export default factory;
