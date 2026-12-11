// Webpack 55897
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { hO: () => d, sG: () => l });
  var r = n(12115),
    i = n(47650),
    o = n(42442),
    s = n(95155),
    a = Object.defineProperty,
    l = [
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
      let n = (0, o.TL)(`Primitive.${t}`),
        i = r.forwardRef((e, r) => {
          let { asChild: i, ...o } = e;
          return (
            "u" > typeof window && (window[Symbol.for("radix-ui")] = !0),
            (0, s.jsx)(i ? n : t, { ...o, ref: r })
          );
        });
      return ((i.displayName = `Primitive.${t}`), { ...e, [t]: i });
    }, {});
  function d(e, t) {
    e && i.flushSync(() => e.dispatchEvent(t));
  }
  a(d, "name", { value: "dispatchDiscreteCustomEvent", configurable: !0 });
};
export default factory;
