// Webpack 62227
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { KQ: () => o, VK: () => i });
  let r = (0, n(83102).eU)("mounted editors", []);
  function i(e) {
    let t = r.get();
    t.includes(e) || r.set([...t, e]);
  }
  function o(e) {
    let t = r.get();
    t.includes(e) && r.set(t.filter((t) => t !== e));
  }
};
export default factory;
