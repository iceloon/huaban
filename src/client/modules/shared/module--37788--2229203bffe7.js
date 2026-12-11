// Webpack 37788
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    NavigationPromisesContext: function () {
      return c;
    },
    PathParamsContext: function () {
      return s;
    },
    PathnameContext: function () {
      return i;
    },
    ReadonlyURLSearchParams: function () {
      return l.ReadonlyURLSearchParams;
    },
    SearchParamsContext: function () {
      return o;
    },
    createDevToolsInstrumentedPromise: function () {
      return f;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(12115),
    l = r(99297),
    o = (0, u.createContext)(null),
    i = (0, u.createContext)(null),
    s = (0, u.createContext)(null),
    c = (0, u.createContext)(null);
  function f(e, t) {
    let r = Promise.resolve(t);
    return ((r.status = "fulfilled"), (r.value = t), (r.displayName = `${e} (SSR)`), r);
  }
};
export default factory;
