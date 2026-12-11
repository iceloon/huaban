// Webpack 3683
const factory = (e, t, n) => {
  n.d(t, { B: () => l });
  var r = n(12115),
    o = n(61566),
    u = n(69690),
    s = n(95155);
  let l = function (e) {
    let { delay: t, closeDelay: n, timeout: l = 400 } = e,
      a = r.useMemo(() => ({ open: t, close: n }), [t, n]);
    return (0, s.jsx)(u.K.Provider, {
      value: t,
      children: (0, s.jsx)(o.T, { delay: a, timeoutMs: l, children: e.children }),
    });
  };
};
export default factory;
