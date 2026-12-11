// Webpack 39862
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    ServerInsertedHTMLContext: function () {
      return l;
    },
    useServerInsertedHTML: function () {
      return o;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(66388)._(r(12115)),
    l = u.default.createContext(null);
  function o(e) {
    let t = (0, u.useContext)(l);
    t && t(e);
  }
};
export default factory;
