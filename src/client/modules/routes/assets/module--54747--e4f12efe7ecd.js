// Webpack 54747
const factory = (e, s, a) => {
  "use strict";
  a.d(s, { n: () => i });
  var t = a(12115);
  let r = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
    },
    i = (0, t.forwardRef)(
      (
        {
          color: e = "currentColor",
          size: s = 24,
          strokeWidth: a,
          absoluteStrokeWidth: i = !1,
          className: l = "",
          altIcon: n,
          showAlt: o = !1,
          icon: c,
          primaryColor: d,
          secondaryColor: u,
          disableSecondaryOpacity: p = !1,
          ...h
        },
        m,
      ) => {
        let x = void 0 !== a ? (i ? (24 * Number(a)) / Number(s) : a) : void 0,
          v = void 0 !== x ? { strokeWidth: x, stroke: "currentColor" } : {},
          b = { ref: m, ...r, width: s, height: s, color: d || e, className: l, ...v, ...h },
          y = [...(o && n ? n : c)]
            .sort(([, e], [, s]) => {
              let a = void 0 !== e.opacity;
              return void 0 !== s.opacity ? 1 : a ? -1 : 0;
            })
            .map(([s, a]) => {
              let r = void 0 !== a.opacity,
                i = r && !p ? a.opacity : void 0,
                l = u
                  ? {
                      ...(void 0 !== a.stroke
                        ? { stroke: r ? u : d || e }
                        : { fill: r ? u : d || e }),
                    }
                  : {};
              return (0, t.createElement)(s, { ...a, ...v, ...l, opacity: i, key: a.key });
            });
        return (0, t.createElement)("svg", b, y);
      },
    );
  i.displayName = "HugeiconsIcon";
};
export default factory;
