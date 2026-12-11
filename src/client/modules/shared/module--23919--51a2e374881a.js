// Webpack 23919
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { H: () => s, b: () => o });
  var r = n(24167),
    i = n(13656);
  async function o(e, t, n) {
    let i = await (0, r.hd)(e);
    return new File([await i.arrayBuffer()], t, { type: n });
  }
  function s() {
    return `https://cdn.tldraw.com/${i.r}`;
  }
};
export default factory;
