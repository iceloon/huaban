// Webpack 71234
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { AV: () => n, B_: () => i });
  let s = Symbol("assistant-ui.transform-scopes");
  function i(e, t) {
    if (e[s]) throw Error("transformScopes is already attached to this resource");
    e[s] = t;
  }
  function n(e) {
    return e[s];
  }
};
export default factory;
