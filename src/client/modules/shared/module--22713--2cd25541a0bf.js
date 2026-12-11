// Webpack 22713
const factory = (e, t, n) => {
  n.d(t, { G: () => i, L: () => a });
  var r = n(12115),
    o = n(23068),
    u = n(97827),
    l = n(42240);
  function a(e, t) {
    var n;
    let l,
      a,
      { onClick: i, onPointerDown: s } =
        ((n = (0, o.K)((n, r) => {
          ("function" == typeof e ? e() : e) || t(r || (u.s4 ? "touch" : ""));
        })),
        (l = r.useRef("")),
        (a = r.useCallback(
          (e) => {
            e.defaultPrevented || ((l.current = e.pointerType), n(e, e.pointerType));
          },
          [n],
        )),
        {
          onClick: r.useCallback(
            (e) => {
              0 === e.detail
                ? n(e, "keyboard")
                : ("pointerType" in e ? n(e, e.pointerType) : n(e, l.current), (l.current = ""));
            },
            [n],
          ),
          onPointerDown: a,
        });
    return r.useMemo(() => ({ onClick: i, onPointerDown: s }), [i, s]);
  }
  function i(e) {
    let [t, n] = r.useState(null),
      o = a(e, n);
    return (
      (0, l.x)(e, (t) => {
        t && !e && n(null);
      }),
      r.useMemo(() => ({ openMethod: t, triggerProps: o }), [t, o])
    );
  }
};
export default factory;
