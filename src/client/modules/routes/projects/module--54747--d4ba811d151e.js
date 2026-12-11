// Webpack 54747
const factory = (e, r, t) => {
  "use strict";
  t.d(r, { n: () => n });
  var a = t(12115);
  let s = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
    },
    n = (0, a.forwardRef)(
      (
        {
          color: e = "currentColor",
          size: r = 24,
          strokeWidth: t,
          absoluteStrokeWidth: n = !1,
          className: c = "",
          altIcon: i,
          showAlt: o = !1,
          icon: l,
          primaryColor: d,
          secondaryColor: u,
          disableSecondaryOpacity: p = !1,
          ...m
        },
        h,
      ) => {
        let j = void 0 !== t ? (n ? (24 * Number(t)) / Number(r) : t) : void 0,
          v = void 0 !== j ? { strokeWidth: j, stroke: "currentColor" } : {},
          k = { ref: h, ...s, width: r, height: r, color: d || e, className: c, ...v, ...m },
          w = [...(o && i ? i : l)]
            .sort(([, e], [, r]) => {
              let t = void 0 !== e.opacity;
              return void 0 !== r.opacity ? 1 : t ? -1 : 0;
            })
            .map(([r, t]) => {
              let s = void 0 !== t.opacity,
                n = s && !p ? t.opacity : void 0,
                c = u
                  ? {
                      ...(void 0 !== t.stroke
                        ? { stroke: s ? u : d || e }
                        : { fill: s ? u : d || e }),
                    }
                  : {};
              return (0, a.createElement)(r, { ...t, ...v, ...c, opacity: n, key: t.key });
            });
        return (0, a.createElement)("svg", k, w);
      },
    );
  n.displayName = "HugeiconsIcon";
};
export default factory;
