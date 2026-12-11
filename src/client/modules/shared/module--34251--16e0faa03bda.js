// Webpack 34251
const factory = (l, e, t) => {
  t.d(e, { A: () => h });
  var r,
    o = t(12115),
    c = t(49105),
    i = t(95155);
  let a = ({ children: l, ref: e, ...t }) =>
    (0, i.jsx)(c.A, { ...t, align: "center", justify: "center", ref: e, children: l });
  var s = (0, o.createContext)({
    appearance: "light",
    setAppearance: function () {},
    isDarkMode: !1,
    themeMode: "light",
    setThemeMode: function () {},
    browserPrefers:
      null !=
        (r =
          "u" > typeof window
            ? matchMedia && matchMedia("(prefers-color-scheme: ".concat("dark", ")"))
            : { matches: !1 }) && r.matches
        ? "dark"
        : "light",
  });
  let h = (0, o.memo)(
    ({
      shape: l = "circle",
      color: e = "#fff",
      background: t,
      size: r,
      style: c,
      iconMultiple: h = 0.75,
      Icon: n,
      iconStyle: v,
      iconClassName: f,
      ...x
    }) => {
      let { isDarkMode: d } = (0, o.useContext)(s);
      return (0, i.jsx)(a, {
        flex: "none",
        style: {
          background: t,
          borderRadius: "circle" === l ? "50%" : Math.floor(0.1 * r),
          boxShadow: ((l, e) => {
            if (e) {
              if (l && "#000" === e) return "0 0 0 1px rgba(255,255,255,0.1) inset";
              else if (!l && "#fff" === e) return "0 0 0 1px rgba(0,0,0,0.05) inset";
            }
          })(d, t),
          color: e,
          height: r,
          overflow: "hidden",
          width: r,
          ...c,
        },
        ...x,
        children:
          n &&
          (0, i.jsx)(n, {
            className: f,
            color: e,
            size: r,
            style: { transform: `scale(${h})`, ...v },
          }),
      });
    },
  );
};
export default factory;
