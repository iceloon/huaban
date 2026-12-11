// Webpack 3584
const factory = (e, t) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "setAttributesFromProps", {
      enumerable: !0,
      get: function () {
        return u;
      },
    }));
  let r = {
      acceptCharset: "accept-charset",
      className: "class",
      htmlFor: "for",
      httpEquiv: "http-equiv",
      noModule: "noModule",
    },
    n = [
      "onLoad",
      "onReady",
      "dangerouslySetInnerHTML",
      "children",
      "onError",
      "strategy",
      "stylesheets",
    ];
  function a(e) {
    return ["async", "defer", "noModule"].includes(e);
  }
  function u(e, t) {
    for (let [u, l] of Object.entries(t)) {
      if (!t.hasOwnProperty(u) || n.includes(u) || void 0 === l) continue;
      let o = r[u] || u.toLowerCase();
      ("SCRIPT" === e.tagName && a(o) ? (e[o] = !!l) : e.setAttribute(o, String(l)),
        (!1 === l || ("SCRIPT" === e.tagName && a(o) && (!l || "false" === l))) &&
          (e.setAttribute(o, ""), e.removeAttribute(o)));
    }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
