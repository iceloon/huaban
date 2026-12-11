// Webpack 22909
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    AppRouterContext: function () {
      return l;
    },
    GlobalLayoutRouterContext: function () {
      return i;
    },
    LayoutRouterContext: function () {
      return o;
    },
    MissingSlotContext: function () {
      return c;
    },
    TemplateContext: function () {
      return s;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(73623)._(r(12115)),
    l = u.default.createContext(null),
    o = u.default.createContext(null),
    i = u.default.createContext(null),
    s = u.default.createContext(null),
    c = u.default.createContext(new Set());
};
export default factory;
