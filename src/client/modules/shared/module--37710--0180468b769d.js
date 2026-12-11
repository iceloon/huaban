// Webpack 37710
const factory = (e, t, a) => {
  a.d(t, { o: () => s });
  var i = a(48624),
    n = a(96395);
  function r(e) {
    return {
      ...e,
      media: (function (e) {
        if (!e) return;
        if ((0, n.lC)(e.src))
          return "video" === e.mediaType
            ? {
                referenceType: "inline-omitted",
                mediaType: "video",
                mimeType: e.mimeType,
                width: e.width,
                height: e.height,
              }
            : {
                referenceType: "inline-omitted",
                mediaType: "image",
                mimeType: e.mimeType,
                width: e.width,
                height: e.height,
                videoFrameRole: e.videoFrameRole,
              };
        let t = e.src.trim();
        if (t)
          return "video" === e.mediaType
            ? {
                referenceType: "url",
                mediaType: "video",
                src: t,
                mimeType: e.mimeType,
                width: e.width,
                height: e.height,
              }
            : {
                referenceType: "url",
                mediaType: "image",
                src: t,
                mimeType: e.mimeType,
                width: e.width,
                height: e.height,
                videoFrameRole: e.videoFrameRole,
              };
      })(e.media),
    };
  }
  function s(e, t = {}) {
    var a;
    let o,
      l,
      c = e.nodes.map((e) => n.d5.parse(e)),
      d = Array.from(
        new Set([...(e.selectedNodeId ? [e.selectedNodeId] : []), ...(e.selectedNodeIds ?? [])]),
      ),
      m = e.selectedNodeId ?? d[0],
      p = m ? c.find((e) => e.id === m) : void 0,
      u = p
        ? c
            .filter((e) => "annotation" === e.kind && e.sourceNodeId === p.id && !!e.text?.trim())
            .map((e) => ({
              id: e.id,
              sourceNodeId: p.id,
              text: e.text.trim(),
              bounds: e.bounds,
              normalizedBounds: (function (e, t) {
                if (!(t.bounds.w <= 0) && !(t.bounds.h <= 0))
                  return {
                    x: (e.bounds.x - t.bounds.x) / t.bounds.w,
                    y: (e.bounds.y - t.bounds.y) / t.bounds.h,
                    w: e.bounds.w / t.bounds.w,
                    h: e.bounds.h / t.bounds.h,
                  };
              })(e, p),
            }))
        : [],
      h = p
        ? ((o = new Set(p.referenceIds)),
          (a = c.filter(
            (e) =>
              e.id !== p.id &&
              "annotation" !== e.kind &&
              (e.sourceNodeId === p.id ||
                p.sourceNodeId === e.id ||
                e.parentNodeId === p.id ||
                p.parentNodeId === e.id ||
                e.referenceIds.includes(p.id) ||
                o.has(e.id)),
          )),
          (l = new Set()),
          a.filter((e) => !l.has(e.id) && (l.add(e.id), !0)))
        : [],
      g = p
        ? (function (e, t, a, i = []) {
            let n = new Set(i),
              r = new Set([
                ...i,
                ...e.referenceIds,
                ...t.flatMap((e) => e.referenceIds),
                ...a.filter((e) => n.has(e.id)).flatMap((e) => e.referenceIds),
              ]);
            return a.filter(
              (t) => r.has(t.id) && t.id !== e.id && "annotation" !== t.kind && !!t.media,
            );
          })(
            p,
            h,
            c,
            d.filter((e) => e !== p.id),
          )
        : [];
    return n.r_.parse({
      id: t.snapshotId ?? `context-${(0, i.i)()}`,
      createdAt: t.createdAt ?? new Date().toISOString(),
      scope: e.scope,
      selectedNodeId: m,
      selectedNodeIds: d.length > 0 ? d : void 0,
      sourceNode: p ? r(p) : void 0,
      annotations: u,
      connectedNodes: h.map(r),
      references: g.map(r),
      canvasNodes:
        "whole-canvas" === e.scope ? c.filter((e) => "annotation" !== e.kind).map(r) : void 0,
    });
  }
};
export default factory;
