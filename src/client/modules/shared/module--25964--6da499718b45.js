// Webpack 25964
const factory = (e, t) => {
  "use strict";
  var r = "function" == typeof Symbol && Symbol.for,
    n = r ? Symbol.for("react.element") : 60103,
    i = r ? Symbol.for("react.portal") : 60106,
    a = r ? Symbol.for("react.fragment") : 60107,
    o = r ? Symbol.for("react.strict_mode") : 60108,
    l = r ? Symbol.for("react.profiler") : 60114,
    u = r ? Symbol.for("react.provider") : 60109,
    c = r ? Symbol.for("react.context") : 60110,
    s = r ? Symbol.for("react.async_mode") : 60111,
    f = r ? Symbol.for("react.concurrent_mode") : 60111,
    d = r ? Symbol.for("react.forward_ref") : 60112,
    h = r ? Symbol.for("react.suspense") : 60113,
    p = (r && Symbol.for("react.suspense_list"), r ? Symbol.for("react.memo") : 60115),
    v = r ? Symbol.for("react.lazy") : 60116;
  function y(e) {
    if ("object" == typeof e && null !== e) {
      var t = e.$$typeof;
      switch (t) {
        case n:
          switch ((e = e.type)) {
            case s:
            case f:
            case a:
            case l:
            case o:
            case h:
              return e;
            default:
              switch ((e = e && e.$$typeof)) {
                case c:
                case d:
                case v:
                case p:
                case u:
                  return e;
                default:
                  return t;
              }
          }
        case i:
          return t;
      }
    }
  }
  (r && Symbol.for("react.block"),
    r && Symbol.for("react.fundamental"),
    r && Symbol.for("react.responder"),
    r && Symbol.for("react.scope"));
  t.isFragment = function (e) {
    return y(e) === a;
  };
};
export default factory;
