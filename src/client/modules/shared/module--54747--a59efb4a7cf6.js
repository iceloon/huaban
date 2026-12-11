// Webpack 54747
const factory = (e, r, t) => {
  t.d(r, { n: () => a });
  var n = t(12115);
  let i = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
    },
    a = (0, n.forwardRef)(
      (
        {
          color: e = "currentColor",
          size: r = 24,
          strokeWidth: t,
          absoluteStrokeWidth: a = !1,
          className: o = "",
          altIcon: d,
          showAlt: s = !1,
          icon: u,
          primaryColor: c,
          secondaryColor: l,
          disableSecondaryOpacity: v = !1,
          ...g
        },
        p,
      ) => {
        let b = void 0 !== t ? (a ? (24 * Number(t)) / Number(r) : t) : void 0,
          f = void 0 !== b ? { strokeWidth: b, stroke: "currentColor" } : {},
          h = { ref: p, ...i, width: r, height: r, color: c || e, className: o, ...f, ...g },
          x = [...(s && d ? d : u)]
            .sort(([, e], [, r]) => {
              let t = void 0 !== e.opacity;
              return void 0 !== r.opacity ? 1 : t ? -1 : 0;
            })
            .map(([r, t]) => {
              let i = void 0 !== t.opacity,
                a = i && !v ? t.opacity : void 0,
                o = l
                  ? {
                      ...(void 0 !== t.stroke
                        ? { stroke: i ? l : c || e }
                        : { fill: i ? l : c || e }),
                    }
                  : {};
              return (0, n.createElement)(r, { ...t, ...f, ...o, opacity: a, key: t.key });
            });
        return (0, n.createElement)("svg", h, x);
      },
    );
  a.displayName = "HugeiconsIcon";
};
export default factory;
