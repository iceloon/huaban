// Webpack 77668
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    hmrRefresh: function () {
      return u.hmrRefresh;
    },
    navigate: function () {
      return u.navigate;
    },
    push: function () {
      return u.push;
    },
    refresh: function () {
      return u.refresh;
    },
    replace: function () {
      return u.replace;
    },
    restore: function () {
      return u.restore;
    },
    traverse: function () {
      return u.traverse;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(97620);
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
