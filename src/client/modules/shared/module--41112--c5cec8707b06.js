// Webpack 41112
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "BailoutToCSRForNextDynamic", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let n = r(12115),
    o = r(47650);
  r(1980);
  let a = r(60614).createReactBrowserBailoutReason.bind(null, "next/dynamic");
  function l({ children: e }) {
    return ((0, n.use)((0, o.browser)(a)), e);
  }
};
export default factory;
