// Webpack 34220
const factory = (e, t, a) => {
  a.d(t, { N: () => d, q: () => c });
  var i = a(38731);
  let n = i.PV([
      i.ai().finite().min(0).max(1),
      i.ai().finite().min(0).max(1),
      i.ai().finite().positive().max(1),
      i.ai().finite().positive().max(1),
    ]),
    r = i.Ik({
      key: i.Yj().trim().min(1),
      contentType: i.Yj().trim().min(1),
      url: i.Yj().optional(),
      width: i.ai().int().positive().optional(),
      height: i.ai().int().positive().optional(),
    }),
    s = i.Ik({
      content: i.Yj(),
      box: i.PV([
        i.ai().int().nonnegative(),
        i.ai().int().nonnegative(),
        i.ai().int().positive(),
        i.ai().int().positive(),
      ]),
      baseline: i.ai().finite().nonnegative(),
    }),
    o = i.Ik({
      mode: i.eu("editable"),
      content: i.Yj(),
      lines: i.YO(s),
      fontFamily: i.Yj().optional(),
      fontCandidates: i.YO(i.Yj()).optional(),
      fontSizePx: i.ai().positive(),
      lineHeightPx: i.ai().positive(),
      fontWeight: i.ai().int().min(100).max(900),
      color: i.Yj().optional(),
      align: i.k5(["left", "center", "right"]),
      sourceBox: n,
      fontMatchStatus: i.k5(["matched", "needs_review"]).optional(),
      recompositionSsim: i.ai().finite().min(0).max(1).optional(),
      ocrConfidence: i.ai().finite().min(0).max(1).optional(),
    }),
    l = i.Ik({
      mode: i.eu("effect"),
      content: i.Yj(),
      sourceBox: n,
      artifact: r,
      thumbnail: r.optional(),
      offsetPx: i.Ik({ x: i.ai().int(), y: i.ai().int() }),
      lines: i.YO(s).default([]),
      geometryStatus: i.eu("approximate").optional(),
      ocrConfidence: i.ai().finite().min(0).max(1).optional(),
    }),
    c = i.Ik({
      provider: i.k5(["mock", "alibaba"]),
      status: i.k5(["completed", "completed_with_warnings", "failed"]),
      source: r,
      imageSize: i.Ik({ width: i.ai().int().positive(), height: i.ai().int().positive() }),
      selections: i.YO(
        i.Ik({
          id: i.Yj().uuid(),
          sequence: i.ai().int().positive(),
          type: i.k5(["icon", "text", "image"]),
          status: i.k5(["completed", "needs_review", "failed"]),
          sourceBox: n,
          z: i.ai().int().min(0).optional(),
          visiblePixelBox: i
            .PV([
              i.ai().int().nonnegative(),
              i.ai().int().nonnegative(),
              i.ai().int().positive(),
              i.ai().int().positive(),
            ])
            .optional(),
          artifact: r.optional(),
          thumbnail: r.optional(),
          mask: r.optional(),
          maskOffsetPx: i
            .Ik({ x: i.ai().int().nonnegative(), y: i.ai().int().nonnegative() })
            .optional(),
          text: i.gM("mode", [o, l]).optional(),
          warnings: i.YO(i.Yj()).default([]),
        }),
      ),
      background: i
        .Ik({
          status: i.k5(["completed", "needs_review", "failed"]),
          artifact: r.optional(),
          mask: r.optional(),
          failedSelections: i
            .YO(i.Ik({ id: i.Yj().uuid(), sequence: i.ai().int().positive() }))
            .default([]),
          quality: i.g1(i.Yj(), i.L5()).optional(),
          retryToken: i.Yj().optional(),
        })
        .optional(),
      warnings: i.YO(i.Yj()).default([]),
      errors: i.YO(i.g1(i.Yj(), i.L5())).default([]),
    }),
    d = i.Ik({
      source: r.extend({ width: i.ai().int().positive(), height: i.ai().int().positive() }),
      sourceToken: i.Yj().trim().min(1),
    });
};
export default factory;
