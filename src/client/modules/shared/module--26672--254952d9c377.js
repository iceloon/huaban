// Webpack 26672
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    isRecoverableError: function () {
      return c;
    },
    onRecoverableError: function () {
      return f;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(73623),
    l = r(1980),
    o = u._(r(36981)),
    i = r(63008),
    s = new WeakSet();
  function c(e) {
    return s.has(e);
  }
  let f = (e) => {
    let t = (0, o.default)(e) && "cause" in e ? e.cause : e;
    (0, l.isBailoutToCSRError)(t) || (0, i.reportGlobalError)(t);
  };
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
