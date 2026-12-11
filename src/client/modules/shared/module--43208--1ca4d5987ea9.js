// Webpack 43208
const factory = (e, t, r) => {
  r.d(t, { h: () => c });
  var n = r(12115),
    l = r(90366),
    o = r(97378),
    i = r(72924),
    u = r(69938),
    a = r(41900),
    s = r(95155);
  let c = n.forwardRef(function (e, t) {
      let { selected: r } = (0, l.G)();
      return e.keepMounted || r ? (0, s.jsx)(d, { ...e, ref: t }) : null;
    }),
    d = n.memo(
      n.forwardRef((e, t) => {
        let { render: r, className: s, style: c, keepMounted: d, ...f } = e,
          { selected: p } = (0, l.G)(),
          m = n.useRef(null),
          { transitionStatus: g, setMounted: v } = (0, o.$)(p),
          h = (0, u.o)("span", e, {
            ref: [t, m],
            state: { selected: p, transitionStatus: g },
            props: [{ "aria-hidden": !0, children: "✔️" }, f],
            stateAttributesMapping: a.G,
          });
        return (
          (0, i.v)({
            batch: !0,
            enabled: !p,
            open: p,
            ref: m,
            onComplete() {
              p || v(!1);
            },
          }),
          h
        );
      }),
    );
};
export default factory;
