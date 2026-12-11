// Webpack 38349
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { s: () => a });
  var s = r(7016),
    i = r(12115),
    n = r(95155),
    o = r(55897);
  let a = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ].reduce((e, t) => {
    var r;
    let a, l;
    return (
      (e[t] =
        ((r = o.sG[t]),
        ((a = (0, i.forwardRef)((e, t) => {
          let o,
            a,
            l,
            c,
            u,
            d = (0, s.c)(17);
          if (
            (d[0] !== e
              ? (({ render: l, asChild: o, children: a, ...c } = e),
                (d[0] = e),
                (d[1] = o),
                (d[2] = a),
                (d[3] = l),
                (d[4] = c))
              : ((o = d[1]), (a = d[2]), (l = d[3]), (c = d[4])),
            l && (0, i.isValidElement)(l))
          ) {
            let e,
              s,
              o = void 0 !== a ? a : l.props.children,
              u = c;
            return (
              d[5] !== l || d[6] !== o
                ? ((e = (0, i.cloneElement)(l, void 0, o)), (d[5] = l), (d[6] = o), (d[7] = e))
                : (e = d[7]),
              d[8] !== t || d[9] !== u || d[10] !== e
                ? ((s = (0, n.jsx)(r, { ...u, asChild: !0, ref: t, children: e })),
                  (d[8] = t),
                  (d[9] = u),
                  (d[10] = e),
                  (d[11] = s))
                : (s = d[11]),
              s
            );
          }
          let h = c;
          return (
            d[12] !== o || d[13] !== a || d[14] !== t || d[15] !== h
              ? ((u = (0, n.jsx)(r, { ...h, asChild: o, ref: t, children: a })),
                (d[12] = o),
                (d[13] = a),
                (d[14] = t),
                (d[15] = h),
                (d[16] = u))
              : (u = d[16]),
            u
          );
        })).displayName = "string" == typeof r ? r : (r.displayName ?? r.name ?? "Component")),
        ((l = a).displayName = `Primitive.${t}`),
        l)),
      e
    );
  }, {});
};
export default factory;
