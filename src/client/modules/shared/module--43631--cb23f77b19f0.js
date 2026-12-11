// Webpack 43631
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { b: () => s });
  var r = n(83102);
  (n(27394), n(12115), n(80614));
  var i = n(97156);
  let o = (0, r.EW)("defaultLocalStorageUserPrefs", () => (0, i.oE)());
  function s(e = {}) {
    return {
      userPreferences: e.userPreferences ?? o,
      setUserPreferences: e.setUserPreferences ?? i.A2,
    };
  }
};
export default factory;
