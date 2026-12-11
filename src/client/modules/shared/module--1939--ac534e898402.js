// Webpack 1939
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { l: () => s });
  let s = (e) =>
    "string" == typeof e
      ? { scope: e.split(".")[0], event: e }
      : { scope: e.scope, event: e.event };
};
export default factory;
