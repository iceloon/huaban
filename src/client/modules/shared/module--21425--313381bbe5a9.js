// Webpack 21425
const factory = (e, t, r) => {
  r.d(t, { A: () => a });
  var n = r(12115);
  let o = (...e) =>
      e
        .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
        .join(" ")
        .trim(),
    l = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    },
    i = (0, n.createContext)({}),
    s = (0, n.forwardRef)(
      (
        {
          color: e,
          size: t,
          width: r,
          height: s,
          strokeWidth: a,
          absoluteStrokeWidth: u,
          nonScalingStroke: c,
          className: d = "",
          children: f,
          iconNode: p = [],
          icon: h = { node: p, aliases: [], size: 24 },
          ...g
        },
        v,
      ) => {
        let {
            size: b = 24,
            strokeWidth: m = 2,
            absoluteStrokeWidth: w = !1,
            nonScalingStroke: y = !1,
            color: R = "currentColor",
            className: k = "",
          } = (0, n.useContext)(i) ?? {},
          S =
            !!f ||
            ((e) => {
              for (let t in e)
                if (t.startsWith("aria-") || "role" === t || "title" === t) return !0;
              return !1;
            })(g),
          [x, C, E = []] = (function (e, t = {}) {
            return (function (e, t = {}) {
              let r = t.attributeNames ?? {},
                n = (e) => r[e] ?? e,
                i = e.size ?? e.width ?? l.width,
                s = e.size ?? e.height ?? l.height,
                a =
                  e.aliases
                    ?.filter((e) => "string" == typeof e && "" !== e.trim())
                    .map((e) => `lucide-${e}`) ?? [],
                u = [...(e.name ? [`lucide-${e.name}`] : []), ...a],
                c = t.className?.split(" ").filter(Boolean) ?? [],
                d = !1 === t.includeDefaultClasses ? o(...c) : o("lucide", ...u, ...c),
                f = t.absoluteStrokeWidth
                  ? (Number(t.strokeWidth ?? l["stroke-width"]) *
                      Number(e.size ?? e.width ?? l.width)) /
                    Number(t.size ?? t.width ?? l.width)
                  : (t.strokeWidth ?? l["stroke-width"]);
              return [
                "svg",
                {
                  ...Object.entries(l).reduce((e, [t, r]) => ((e[n(t)] = r), e), {}),
                  ...("color" in t && t.color && { [n("stroke")]: t.color }),
                  ...("size" in t &&
                    null != t.size && { [n("width")]: t.size, [n("height")]: t.size }),
                  ...("width" in t && null != t.width && { [n("width")]: t.width }),
                  ...("height" in t && null != t.height && { [n("height")]: t.height }),
                  [n("stroke-width")]: f,
                  ...(d && { [n("class")]: d }),
                  [n("viewBox")]: `0 0 ${i} ${s}`,
                  ...(!1 === t.hasA11yProp ? { [n("aria-hidden")]: "true" } : {}),
                  ...("attributes" in t && t.attributes),
                },
                e.node.map((e) => {
                  let [r, o, l] = e,
                    i = t.nonScalingStroke
                      ? { [n("vector-effect")]: "non-scaling-stroke", ...o }
                      : o;
                  return l ? [r, i, l] : [r, i];
                }),
              ];
            })(e, {
              ...t,
              attributeNames: {
                ...t.attributeNames,
                class: "className",
                "stroke-width": "strokeWidth",
                "stroke-linecap": "strokeLinecap",
                "stroke-linejoin": "strokeLinejoin",
                "vector-effect": "vectorEffect",
              },
            });
          })(h, {
            color: e ?? R,
            width: r ?? t ?? b,
            height: s ?? t ?? b,
            strokeWidth: a ?? m,
            absoluteStrokeWidth: u ?? w,
            nonScalingStroke: c ?? y,
            className: o(k, d),
            hasA11yProp: S,
            attributes: g,
          });
        return (0, n.createElement)(x, { ref: v, ...C }, [
          ...E.map(([e, t]) => (0, n.createElement)(e, t)),
          ...(Array.isArray(f) ? f : [f]),
        ]);
      },
    );
  function a(e, t = [], r = []) {
    let o,
      l =
        "string" == typeof e
          ? (function (e, t, r = []) {
              if (null == t) throw Error("[lucide]: iconNode is required when icon name is used");
              return {
                name: e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
                size: 24,
                node: t,
                ...(r.length > 0 ? { aliases: r } : {}),
              };
            })(e, t, r)
          : e,
      i = (0, n.forwardRef)(({ className: e, ...t }, r) =>
        (0, n.createElement)(s, { ref: r, icon: l, className: e, ...t }),
      );
    return (
      l.name &&
        (i.displayName =
          (o = ((e) => {
            let t = "",
              r = !1;
            for (let n of e) {
              if ("-" === n || "_" === n || n <= " ") {
                r = t.length > 0;
                continue;
              }
              (0 === t.length ? (t += n.toLowerCase()) : (t += r ? n.toUpperCase() : n), (r = !1));
            }
            return t;
          })(l.name))
            .charAt(0)
            .toUpperCase() + o.slice(1)),
      i
    );
  }
};
export default factory;
