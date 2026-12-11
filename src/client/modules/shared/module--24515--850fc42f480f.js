// Webpack 24515
const factory = (e, t, a) => {
  a.d(t, { OE: () => m, dN: () => p, ts: () => c });
  var i = a(38731),
    n = a(56002);
  let r = i.k5(["icon", "logo", "avatar", "illustration", "banner", "decoration", "region"]),
    s = i.k5([
      "icon",
      "logo",
      "avatar",
      "product",
      "illustration",
      "banner",
      "decoration",
      "text",
      "background",
      "button",
      "card",
      "input",
      "system-control",
      "unknown",
    ]),
    o = i.k5(["extract", "skip"]),
    l = i.k5(["rectangle", "transparent"]),
    c = i.k5(["icon", "text", "image"]),
    d = i.k5(["auto", "editable", "effect"]);
  i.k5(["model", "ai-redraw", "native"]);
  let m = i.Ik({
    x: i.ai().int().nonnegative(),
    y: i.ai().int().nonnegative(),
    width: i.ai().int().positive(),
    height: i.ai().int().positive(),
  });
  m.extend({
    id: i.Yj().trim().min(1).max(128),
    name: i.Yj().trim().min(1).max(120),
    assetType: r,
    elementType: s.optional(),
    decision: o.optional(),
    cropMode: l.default("rectangle"),
    layerType: c.nullable().optional(),
    textMode: d.optional(),
    analysisId: i.Yj().trim().min(1).max(128).optional(),
    analysisElementId: i.Yj().trim().min(1).max(128).optional(),
    sourceRectConfidence: i.ai().finite().min(0).max(1).optional(),
    semanticEvidence: i.YO(i.Yj().trim().min(1).max(160)).max(16).optional(),
    confidence: i.ai().min(0).max(1).default(1),
    recommended: i.zM().default(!0),
    reason: i.Yj().trim().max(240).optional(),
  });
  let p = i.Ik({
    sourceHolderId: i.Yj().trim().min(1),
    sourceImageId: i.Yj().trim().min(1),
    sourceVersionId: i.Yj().trim().min(1).optional(),
    sessionId: i.Yj().trim().min(1),
    mode: i.k5(["automatic", "manual"]),
    assetType: r,
    cropMode: l,
    sourceRect: m,
    sourceImageSize: i.Ik({ width: i.ai().int().positive(), height: i.ai().int().positive() }),
    createdAt: n.w$(),
  });
};
export default factory;
