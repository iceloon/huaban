// Webpack 96395
const factory = (e, t, a) => {
  a.d(t, { d5: () => j, lC: () => y, r_: () => I });
  var i = a(38731),
    n = a(56002),
    r = a(32822),
    s = a(16932);
  let o = i.k5(["selection", "whole-canvas"]),
    l = i.k5(["image", "video", "holder", "annotation", "other"]),
    c = i.Ik({
      x: i.ai().finite(),
      y: i.ai().finite(),
      w: i.ai().finite().nonnegative(),
      h: i.ai().finite().nonnegative(),
    }),
    d = i.k5(["first-frame", "last-frame"]),
    m = i.Ik({
      mediaType: i.eu("image"),
      src: i.Yj(),
      mimeType: i.Yj().trim().min(1).optional(),
      width: i.ai().int().positive().optional(),
      height: i.ai().int().positive().optional(),
      videoFrameRole: d.optional(),
    }),
    p = i.Ik({
      mediaType: i.eu("video"),
      src: i.Yj(),
      mimeType: i.Yj().trim().min(1).optional(),
      width: i.ai().int().positive().optional(),
      height: i.ai().int().positive().optional(),
      videoFrameRole: i.Zm().optional(),
    }),
    u = i.gM("mediaType", [m, p]),
    h = m.extend({ referenceType: i.eu("url"), src: i.Yj().trim().min(1) }),
    g = p.extend({ referenceType: i.eu("url"), src: i.Yj().trim().min(1) }),
    f = m.omit({ src: !0 }).extend({ referenceType: i.eu("inline-omitted") }),
    x = p.omit({ src: !0 }).extend({ referenceType: i.eu("inline-omitted") }),
    v = i.KC([h, g, f, x]);
  function y(e) {
    let t = e.trim();
    return /^data:/i.test(t) || /^blob:/i.test(t) || /data:[^,]*;base64,/i.test(e);
  }
  let b = i.vk((e) => {
      if (
        !e ||
        "object" != typeof e ||
        Array.isArray(e) ||
        "url" !== e.referenceType ||
        "string" != typeof e.src ||
        !y(e.src)
      )
        return e;
      let t = { ...e };
      return (delete t.src, { ...t, referenceType: "inline-omitted" });
    }, v),
    j = i.Ik({
      id: i.Yj().trim().min(1),
      kind: l,
      bounds: c,
      text: i.Yj().optional(),
      versionId: i.Yj().trim().min(1).optional(),
      sourceNodeId: i.Yj().trim().min(1).optional(),
      parentNodeId: i.Yj().trim().min(1).optional(),
      media: u.optional(),
      videoPromptDocument: s.MJ.optional(),
      referenceIds: i.YO(i.Yj().trim().min(1)).default([]),
    }),
    w = j.omit({ media: !0 }).extend({ media: b.optional() }),
    k = i.Ik({
      id: i.Yj().trim().min(1),
      sourceNodeId: i.Yj().trim().min(1),
      text: i.Yj().trim().min(1),
      bounds: c,
      normalizedBounds: c.optional(),
    }),
    I = i.Ik({
      id: r.f1,
      createdAt: n.w$(),
      scope: o,
      selectedNodeId: i.Yj().trim().min(1).optional(),
      selectedNodeIds: i.YO(i.Yj().trim().min(1)).optional(),
      sourceNode: w.optional(),
      annotations: i.YO(k),
      connectedNodes: i.YO(w),
      references: i.YO(w),
      canvasNodes: i.YO(w).optional(),
    });
};
export default factory;
