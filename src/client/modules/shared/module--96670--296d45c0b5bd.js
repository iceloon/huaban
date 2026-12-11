// Webpack 96670
const factory = (e, t, a) => {
  a.d(t, { B: () => o, E: () => s });
  var i = a(35614),
    n = a(65098),
    r = a(78265);
  async function s(e) {
    let t = await (0, i.PXz)(e),
      a = { ...(0, r.J)(t), legacyDocument: t };
    return (0, n.gn)(a);
  }
  function o(e) {
    try {
      let t = JSON.parse(e);
      return "asui-canvas-flow" === t.format && "string" == typeof t.legacyDocument
        ? t.legacyDocument
        : null;
    } catch {
      return null;
    }
  }
};
export default factory;
