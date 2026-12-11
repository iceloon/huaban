// Webpack 54747
const factory = (e, t, r) => {
  r.d(t, { n: () => o });
  var n = r(12115);
  let i = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
    },
    o = (0, n.forwardRef)(
      (
        {
          color: e = "currentColor",
          size: t = 24,
          strokeWidth: r,
          absoluteStrokeWidth: o = !1,
          className: l = "",
          altIcon: a,
          showAlt: s = !1,
          icon: u,
          primaryColor: d,
          secondaryColor: c,
          disableSecondaryOpacity: f = !1,
          ...p
        },
        g,
      ) => {
        let m = void 0 !== r ? (o ? (24 * Number(r)) / Number(t) : r) : void 0,
          h = void 0 !== m ? { strokeWidth: m, stroke: "currentColor" } : {},
          y = { ref: g, ...i, width: t, height: t, color: d || e, className: l, ...h, ...p },
          v = [...(s && a ? a : u)]
            .sort(([, e], [, t]) => {
              let r = void 0 !== e.opacity;
              return void 0 !== t.opacity ? 1 : r ? -1 : 0;
            })
            .map(([t, r]) => {
              let i = void 0 !== r.opacity,
                o = i && !f ? r.opacity : void 0,
                l = c
                  ? {
                      ...(void 0 !== r.stroke
                        ? { stroke: i ? c : d || e }
                        : { fill: i ? c : d || e }),
                    }
                  : {};
              return (0, n.createElement)(t, { ...r, ...h, ...l, opacity: o, key: r.key });
            });
        return (0, n.createElement)("svg", y, v);
      },
    );
  o.displayName = "HugeiconsIcon";
};
export default factory;
