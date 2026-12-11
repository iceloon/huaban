// Webpack 28539
const factory = (e, t, r) => {
  r.d(t, { E: () => o });
  var n = r(95155);
  let l = "base-ui-disable-scrollbar",
    o = {
      className: l,
      getElement: (e) =>
        (0, n.jsx)("style", {
          nonce: e,
          href: l,
          precedence: "base-ui:low",
          children: `.${l}{scrollbar-width:none}.${l}::-webkit-scrollbar{display:none}`,
        }),
    };
};
export default factory;
