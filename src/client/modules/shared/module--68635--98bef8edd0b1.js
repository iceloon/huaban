// Webpack 68635
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let n = r(95155),
    i = r(12115),
    s = r(41112);
  function a(e) {
    return { default: e && "default" in e ? e.default : e };
  }
  r(21957);
  let o = { loader: () => Promise.resolve(a(() => null)), loading: null, ssr: !0 },
    l = function (e) {
      let t = { ...o, ...e },
        r = (0, i.lazy)(() => t.loader().then(a)),
        l = t.loading;
      function c(e) {
        let a = l ? (0, n.jsx)(l, { isLoading: !0, pastDelay: !0, error: null }) : null,
          o = !t.ssr || !!t.loading,
          c = o ? i.Suspense : i.Fragment,
          h = t.ssr
            ? (0, n.jsxs)(n.Fragment, { children: [null, (0, n.jsx)(r, { ...e })] })
            : (0, n.jsx)(s.BailoutToCSRForNextDynamic, { children: (0, n.jsx)(r, { ...e }) });
        return (0, n.jsx)(c, { ...(o ? { fallback: a } : {}), children: h });
      }
      return ((c.displayName = "LoadableComponent"), c);
    };
};
export default factory;
