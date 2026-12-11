// Webpack 51309
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    onCaughtError: function () {
      return d;
    },
    onUncaughtError: function () {
      return p;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(73623),
    l = r(58904),
    o = r(1980),
    i = r(63008),
    s = r(47600),
    c = u._(r(27123)),
    f = {
      decorateDevError: (e) => e,
      handleClientError: () => {},
      originConsoleError: console.error.bind(console),
    };
  function d(e, t) {
    let r,
      n,
      a = t.errorBoundary?.constructor;
    if (
      (r =
        r || (a === s.ErrorBoundaryHandler && t.errorBoundary.props.errorComponent === c.default))
    )
      return h(e, n);
    (0, o.isBailoutToCSRError)(e) || (0, l.isNextRouterError)(e) || f.originConsoleError(e);
  }
  function p(e) {
    h(e);
  }
  function h(e, t) {
    (0, o.isBailoutToCSRError)(e) || (0, l.isNextRouterError)(e) || (0, i.reportGlobalError)(e);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
