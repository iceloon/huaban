// Webpack 74581
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return o;
      },
    }));
  let n = r(66388),
    a = r(95155),
    u = n._(r(12115)),
    l = r(22909);
  function o() {
    let e = (0, u.useContext)(l.TemplateContext);
    return (0, a.jsx)(a.Fragment, { children: e });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
