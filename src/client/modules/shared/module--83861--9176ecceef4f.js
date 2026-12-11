// Webpack 83861
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }), r(52431));
  let n = r(93294),
    a = r(42);
  ((0, n.appBootstrap)((e) => {
    let { hydrate: t } = r(55448);
    (r(74036), r(57121), t(a, e));
  }),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;
