// Webpack 33979
const factory = (e, t, a) => {
  a.d(t, { K: () => r });
  var i = a(65098),
    n = a(78265);
  function r(e) {
    if (!e || 0 === e.trim().length)
      return (0, i.LP)(
        JSON.stringify({
          format: "asui-canvas-flow",
          version: 1,
          nodes: [],
          edges: [],
          viewport: { x: 0, y: 0, zoom: 1 },
        }),
      );
    if ("asui-canvas-flow" === JSON.parse(e).format) {
      var t;
      let a, n;
      return (
        (a = new Set((t = (0, i.LP)(e)).nodes.map((e) => e.id))),
        (n = (0, i.Mq)(
          t.nodes.map((e) => {
            let t = e.parentId && a.has(e.parentId) ? e.parentId : void 0,
              n = e.data.meta.pixelWidth,
              r = e.data.meta.pixelHeight,
              s =
                "image" === e.data.kind &&
                "string" == typeof e.data.meta.versionId &&
                "number" == typeof n &&
                Number.isFinite(n) &&
                n > 0 &&
                "number" == typeof r &&
                Number.isFinite(r) &&
                r > 0 &&
                e.width === n &&
                e.height === r,
              o =
                ("image" === e.data.kind && 560 === e.width && 360 === e.height) ||
                ("video" === e.data.kind && 480 === e.width && 320 === e.height) ||
                (("image" === e.data.kind || "video" === e.data.kind) &&
                  640 === e.width &&
                  360 === e.height),
              l = s
                ? { width: i.yM.width, height: Math.max(48, Math.round((i.yM.width * r) / n)) }
                : void 0;
            return {
              ...e,
              ...(o ? i.yM : (l ?? {})),
              ...(t ? { parentId: t } : { parentId: void 0 }),
              data: { ...e.data, ...(t ? { parentId: t } : { parentId: void 0 }) },
            };
          }),
        )),
        { ...t, nodes: n }
      );
    }
    return (0, n.J)(e);
  }
};
export default factory;
