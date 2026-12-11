// Webpack 19766
const factory = (e, t, r) => {
  r.d(t, { h: () => u });
  var n = r(12115),
    l = r(40716),
    o = r(90366),
    i = r(69938);
  let u = n.memo(
    n.forwardRef(function (e, t) {
      let { index: r, textRef: u, selectedByFocus: a } = (0, o.G)(),
        s = (0, l.ll)(),
        { render: c, className: d, style: f, ...p } = e,
        m = n.useCallback(
          (e) => {
            e &&
              (0 === r && (s.context.firstItemTextRef.current = e),
              a && (s.context.selectedItemTextRef.current = e));
          },
          [s, r, a],
        );
      return (0, i.o)("div", e, { ref: [m, t, u], props: p });
    }),
  );
};
export default factory;
