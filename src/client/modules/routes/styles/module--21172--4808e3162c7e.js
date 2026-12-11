// Webpack 21172
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "useMergedRef", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let a = r(12115);
  function l(e, t) {
    let r = (0, a.useRef)(null),
      l = (0, a.useRef)(null);
    return (0, a.useCallback)(
      (a) => {
        if (null === a) {
          let e = r.current;
          e && ((r.current = null), e());
          let t = l.current;
          t && ((l.current = null), t());
        } else (e && (r.current = i(e, a)), t && (l.current = i(t, a)));
      },
      [e, t],
    );
  }
  function i(e, t) {
    if ("function" != typeof e)
      return (
        (e.current = t),
        () => {
          e.current = null;
        }
      );
    {
      let r = e(t);
      return "function" == typeof r ? r : () => e(null);
    }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
