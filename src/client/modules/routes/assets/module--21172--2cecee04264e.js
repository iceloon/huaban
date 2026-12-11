// Webpack 21172
const factory = (e, s, a) => {
  "use strict";
  (Object.defineProperty(s, "__esModule", { value: !0 }),
    Object.defineProperty(s, "useMergedRef", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }));
  let t = a(12115);
  function r(e, s) {
    let a = (0, t.useRef)(null),
      r = (0, t.useRef)(null);
    return (0, t.useCallback)(
      (t) => {
        if (null === t) {
          let e = a.current;
          e && ((a.current = null), e());
          let s = r.current;
          s && ((r.current = null), s());
        } else (e && (a.current = i(e, t)), s && (r.current = i(s, t)));
      },
      [e, s],
    );
  }
  function i(e, s) {
    if ("function" != typeof e)
      return (
        (e.current = s),
        () => {
          e.current = null;
        }
      );
    {
      let a = e(s);
      return "function" == typeof a ? a : () => e(null);
    }
  }
  ("function" == typeof s.default || ("object" == typeof s.default && null !== s.default)) &&
    void 0 === s.default.__esModule &&
    (Object.defineProperty(s.default, "__esModule", { value: !0 }),
    Object.assign(s.default, s),
    (e.exports = s.default));
};
export default factory;
