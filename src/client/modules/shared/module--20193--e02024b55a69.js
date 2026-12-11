// Webpack 20193
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Y: () => i, Z: () => s });
  let s = () => {
      throw Error(
        "Rendered more hooks than during the previous render. Hooks must be called in the exact same order in every render.",
      );
    },
    i = () => {
      throw Error("Hook order changed between renders");
    };
};
export default factory;
