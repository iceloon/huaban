// Webpack 54747
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { n: () => i });
  var a = r(12115);
  let l = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
    },
    i = (0, a.forwardRef)(
      (
        {
          color: e = "currentColor",
          size: t = 24,
          strokeWidth: r,
          absoluteStrokeWidth: i = !1,
          className: n = "",
          altIcon: s,
          showAlt: o = !1,
          icon: c,
          primaryColor: u,
          secondaryColor: d,
          disableSecondaryOpacity: p = !1,
          ...m
        },
        y,
      ) => {
        let h = void 0 !== r ? (i ? (24 * Number(r)) / Number(t) : r) : void 0,
          g = void 0 !== h ? { strokeWidth: h, stroke: "currentColor" } : {},
          b = { ref: y, ...l, width: t, height: t, color: u || e, className: n, ...g, ...m },
          f = [...(o && s ? s : c)]
            .sort(([, e], [, t]) => {
              let r = void 0 !== e.opacity;
              return void 0 !== t.opacity ? 1 : r ? -1 : 0;
            })
            .map(([t, r]) => {
              let l = void 0 !== r.opacity,
                i = l && !p ? r.opacity : void 0,
                n = d
                  ? {
                      ...(void 0 !== r.stroke
                        ? { stroke: l ? d : u || e }
                        : { fill: l ? d : u || e }),
                    }
                  : {};
              return (0, a.createElement)(t, { ...r, ...g, ...n, opacity: i, key: r.key });
            });
        return (0, a.createElement)("svg", b, f);
      },
    );
  i.displayName = "HugeiconsIcon";
};
export default factory;
