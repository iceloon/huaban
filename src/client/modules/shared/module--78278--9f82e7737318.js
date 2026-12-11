// Webpack 78278
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { h: () => i });
  var s = r(46173);
  let i = (e, t) => {
    s.y &&
      e.length !== t.length &&
      console.error(`The final argument passed to a hook changed size between renders. The order and size of this array must remain constant.

Previous: [${e.join(", ")}]
Incoming: [${t.join(", ")}]`);
    for (let r = 0; r < e.length && r < t.length; r++) if (!Object.is(e[r], t[r])) return !1;
    return !0;
  };
};
export default factory;
