// Webpack 68635
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return i;
      },
    }));
  let n = r(95155),
    o = r(12115),
    a = r(41112);
  function l(e) {
    return { default: e && "default" in e ? e.default : e };
  }
  r(21957);
  let u = { loader: () => Promise.resolve(l(() => null)), loading: null, ssr: !0 },
    i = function (e) {
      let t = { ...u, ...e },
        r = (0, o.lazy)(() => t.loader().then(l)),
        i = t.loading;
      function s(e) {
        let l = i ? (0, n.jsx)(i, { isLoading: !0, pastDelay: !0, error: null }) : null,
          u = !t.ssr || !!t.loading,
          s = u ? o.Suspense : o.Fragment,
          c = t.ssr
            ? (0, n.jsxs)(n.Fragment, { children: [null, (0, n.jsx)(r, { ...e })] })
            : (0, n.jsx)(a.BailoutToCSRForNextDynamic, { children: (0, n.jsx)(r, { ...e }) });
        return (0, n.jsx)(s, { ...(u ? { fallback: l } : {}), children: c });
      }
      return ((s.displayName = "LoadableComponent"), s);
    };
};
export default factory;
