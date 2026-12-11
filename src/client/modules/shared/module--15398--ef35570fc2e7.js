// Webpack 15398
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { c5: () => o, wY: () => n, zT: () => i });
  let s = null;
  function i(e, t) {
    ((e.currentIndex = 0), (e.wipContextDeps = null), (e.wipCommitCallbacks = []));
    let r = s;
    s = e;
    try {
      if ((t(), (e.isFirstRender = !1), e.cells.length !== e.currentIndex))
        throw Error(
          `Rendered ${e.currentIndex} hooks but expected ${e.cells.length}. Hooks must be called in the exact same order in every render.`,
        );
    } finally {
      s = r;
    }
  }
  function n() {
    if (!s) throw Error("No resource fiber available");
    return s;
  }
  function o() {
    return s;
  }
};
export default factory;
