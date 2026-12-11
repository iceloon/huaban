// Webpack 54747
const factory = (e, t, r) => {
  r.d(t, { n: () => a });
  var n = r(12115);
  let o = {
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
          size: t = 24,
          strokeWidth: r,
          absoluteStrokeWidth: a = !1,
          className: l = "",
          altIcon: u,
          showAlt: i = !1,
          icon: s,
          primaryColor: c,
          secondaryColor: d,
          disableSecondaryOpacity: f = !1,
          ...b
        },
        v,
      ) => {
        let y = void 0 !== r ? (a ? (24 * Number(r)) / Number(t) : r) : void 0,
          p = void 0 !== y ? { strokeWidth: y, stroke: "currentColor" } : {},
          g = { ref: v, ...o, width: t, height: t, color: c || e, className: l, ...p, ...b },
          m = [...(i && u ? u : s)]
            .sort(([, e], [, t]) => {
              let r = void 0 !== e.opacity;
              return void 0 !== t.opacity ? 1 : r ? -1 : 0;
            })
            .map(([t, r]) => {
              let o = void 0 !== r.opacity,
                a = o && !f ? r.opacity : void 0,
                l = d
                  ? {
                      ...(void 0 !== r.stroke
                        ? { stroke: o ? d : c || e }
                        : { fill: o ? d : c || e }),
                    }
                  : {};
              return (0, n.createElement)(t, { ...r, ...p, ...l, opacity: a, key: r.key });
            });
        return (0, n.createElement)("svg", g, m);
      },
    );
  a.displayName = "HugeiconsIcon";
};
export default factory;
