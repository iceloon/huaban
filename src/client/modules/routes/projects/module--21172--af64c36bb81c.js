// Webpack 21172
const factory = (e, r, t) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", { value: !0 }),
    Object.defineProperty(r, "useMergedRef", {
      enumerable: !0,
      get: function () {
        return s;
      },
    }));
  let a = t(12115);
  function s(e, r) {
    let t = (0, a.useRef)(null),
      s = (0, a.useRef)(null);
    return (0, a.useCallback)(
      (a) => {
        if (null === a) {
          let e = t.current;
          e && ((t.current = null), e());
          let r = s.current;
          r && ((s.current = null), r());
        } else (e && (t.current = n(e, a)), r && (s.current = n(r, a)));
      },
      [e, r],
    );
  }
  function n(e, r) {
    if ("function" != typeof e)
      return (
        (e.current = r),
        () => {
          e.current = null;
        }
      );
    {
      let t = e(r);
      return "function" == typeof t ? t : () => e(null);
    }
  }
  ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
    void 0 === r.default.__esModule &&
    (Object.defineProperty(r.default, "__esModule", { value: !0 }),
    Object.assign(r.default, r),
    (e.exports = r.default));
};
export default factory;
