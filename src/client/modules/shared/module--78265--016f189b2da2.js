// Webpack 78265
const factory = (e, t, a) => {
  a.d(t, { J: () => l });
  var i = a(65098);
  function n(e) {
    return "object" == typeof e && null !== e ? e : null;
  }
  function r(e) {
    return "string" == typeof e && e.length > 0 ? e : void 0;
  }
  function s(e) {
    return "number" == typeof e && Number.isFinite(e) ? e : void 0;
  }
  function o(e) {
    let t = r(e.flowEdgeKind) ?? r(e.kind) ?? r(e.asuiNode);
    return "version-link" === t
      ? "version-link"
      : "video-link" === t
        ? "video-link"
        : "source-link" === t
          ? "source-link"
          : "custom";
  }
  function l(e) {
    var t;
    let a,
      l,
      c = Array.isArray((t = JSON.parse(e).records)) ? t.map(n).filter((e) => null !== e) : [],
      d = new Map(
        c.filter((e) => "asset" === e.typeName && "string" == typeof e.id).map((e) => [e.id, e]),
      ),
      m = c.filter((e) => "shape" === e.typeName),
      p = m
        .map((e) =>
          (function (e, t) {
            let a,
              i,
              l,
              c,
              d,
              m,
              p,
              u,
              h = r(e.id);
            if (!h || "shape" !== e.typeName) return null;
            let g = n(e.meta) ?? {};
            if (
              r(g.sourceShapeId) &&
              r(g.targetShapeId) &&
              ("arrow" === e.type ||
                ("custom" !== o(g) &&
                  !["frame", "image", "video", "text"].includes(r(e.type) ?? "")))
            )
              return null;
            let f =
                ((a = r(e.type)),
                (i = r(g.asuiNode) ?? r(g.kind)),
                "image" === a
                  ? "image"
                  : "video" === a
                    ? "video"
                    : "text" === a
                      ? "text"
                      : "geo" === a || "draw" === a
                        ? "model-annotation" === g.kind
                          ? "model-annotation"
                          : "annotation"
                        : "agent-prompt" === i
                          ? "agent-prompt"
                          : "3d-preview" === i || "3d-model" === i
                            ? "three-d"
                            : "image-holder" === i ||
                                "layering-result" === i ||
                                "generated-image" === i
                              ? "image"
                              : "video-node" === i || "generated-video" === i
                                ? "video"
                                : "frame" === a
                                  ? "frame"
                                  : "unknown"),
              x = n(e.props),
              v = { x: s(e.x) ?? 0, y: s(e.y) ?? 0 },
              y = s(x?.w),
              b = s(x?.h),
              j = r(e.parentId);
            return {
              id: h,
              type: f,
              position: v,
              ...(y && y > 0 ? { width: y } : {}),
              ...(b && b > 0 ? { height: b } : {}),
              ...(j ? { parentId: j } : {}),
              data:
                ((l = n(e.props)),
                (u =
                  "image" === f || "video" === f
                    ? ((c = n(e.props)),
                      (m = (d = r(c?.assetId)) ? t.get(d) : void 0),
                      (p = n(m?.props)),
                      { assetId: d, src: r(p?.src) ?? r(c?.url) })
                    : {}),
                {
                  kind: f,
                  label: r(l?.name) ?? r(g.originalFileName),
                  src: u.src,
                  mediaType: "video" === f ? "video" : "image" === f ? "image" : void 0,
                  assetId: u.assetId,
                  parentId: r(e.parentId),
                  legacyType: r(e.type),
                  meta: g,
                }),
            };
          })(e, d),
        )
        .filter((e) => null !== e),
      u = new Set(p.map((e) => e.id)),
      h = (0, i.Mq)(
        p.map((e) => {
          let t = e.parentId && u.has(e.parentId) ? e.parentId : void 0;
          return {
            ...e,
            ...(t ? { parentId: t } : { parentId: void 0 }),
            data: { ...e.data, ...(t ? { parentId: t } : { parentId: void 0 }) },
          };
        }),
      ),
      g = m
        .map((e) => {
          let t, a, i, s;
          return (
            (a = r((t = n(e.meta) ?? {}).sourceShapeId)),
            (i = r(e.id)),
            (s = r(t.targetShapeId) ?? i),
            i && a && s && u.has(a) && u.has(s)
              ? { id: i, source: a, target: s, data: { kind: o(t), meta: t } }
              : null
          );
        })
        .filter((e) => null !== e);
    return {
      format: i.g9,
      version: i.Bc,
      nodes: h,
      edges: g,
      viewport:
        ((a = c.find((e) => "instance_page_state" === e.typeName)),
        (l = n(a?.camera)),
        { x: s(l?.x) ?? 0, y: s(l?.y) ?? 0, zoom: Math.max(0.01, s(l?.z) ?? 1) }),
    };
  }
};
export default factory;
