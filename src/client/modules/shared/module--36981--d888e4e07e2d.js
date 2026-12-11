// Webpack 36981
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    default: function () {
      return l;
    },
    getProperError: function () {
      return o;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(3967);
  function l(e) {
    return "object" == typeof e && null !== e && "name" in e && "message" in e;
  }
  function o(e) {
    let t;
    return l(e)
      ? e
      : Error(
          (0, u.isPlainObject)(e)
            ? ((t = new WeakSet()),
              JSON.stringify(e, (e, r) => {
                if ("object" == typeof r && null !== r) {
                  if (t.has(r)) return "[Circular]";
                  t.add(r);
                }
                return r;
              }))
            : e + "",
        );
  }
};
export default factory;
