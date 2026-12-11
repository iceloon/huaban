// Webpack 4343
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { H: () => a, w: () => s });
  var r = n(81467),
    i = n(24167),
    o = n(59830);
  function s(e) {
    switch (e.type) {
      case "shapes": {
        let t = e.shapeIds.map((e) => l(e.slice(6)));
        return `s${t.join(".")}`;
      }
      case "page":
        return "p" + l(r.tv.parseId(e.pageId));
      case "viewport": {
        let { bounds: t, pageId: n } = e,
          i = `v${Math.round(t.x)}.${Math.round(t.y)}.${Math.round(t.w)}.${Math.round(t.h)}`;
        return (n && (i += "." + l(r.tv.parseId(n))), i);
      }
      default:
        (0, i.h6)(e);
    }
  }
  function a(e) {
    switch (e[0]) {
      case "s":
        return {
          type: "shapes",
          shapeIds: e
            .slice(1)
            .split(".")
            .filter(Boolean)
            .map((e) => (0, r.n6)(decodeURIComponent(e))),
        };
      case "p":
        return { type: "page", pageId: r.tv.createId(decodeURIComponent(e.slice(1))) };
      case "v": {
        let [t, n, i, s, a] = e.slice(1).split("."),
          l = new o.az(Number(t), Number(n), Number(i), Number(s));
        if (!([l.x, l.y, l.w, l.h].every(Number.isFinite) && l.w > 0 && l.h > 0))
          throw Error("Invalid deep link string");
        return {
          type: "viewport",
          bounds: l,
          pageId: a ? r.tv.createId(decodeURIComponent(a)) : void 0,
        };
      }
      default:
        throw Error("Invalid deep link string");
    }
  }
  function l(e) {
    return encodeURIComponent(e).replace(/\./g, "%2E");
  }
};
export default factory;
