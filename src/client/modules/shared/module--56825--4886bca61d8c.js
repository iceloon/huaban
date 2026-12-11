// Webpack 56825
const factory = (e, t, a) => {
  a.d(t, { g_: () => v, yB: () => b });
  var i = a(38731),
    n = a(56002),
    r = a(32822);
  let s = i
      .Yj()
      .min(1)
      .max(160)
      .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/),
    o = i
      .Yj()
      .min(1)
      .max(192)
      .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/),
    l = i
      .Ik({
        x: i.ai().finite(),
        y: i.ai().finite(),
        w: i.ai().finite().positive(),
        h: i.ai().finite().positive(),
      })
      .strict(),
    c = i.Ik({ type: i.eu("create-image-node"), nodeRef: s, artifact: r.gA, bounds: l }).strict(),
    d = i
      .Ik({
        type: i.eu("create-video-node"),
        nodeRef: s,
        artifact: r.qs,
        prompt: i.Yj().trim().min(1),
        bounds: l,
      })
      .strict(),
    m = i
      .Ik({
        type: i.eu("create-prompt-node"),
        nodeRef: s,
        title: i.Yj().trim().min(1).max(120),
        content: i.Yj().trim().min(1).max(4e4),
        bounds: l,
      })
      .strict(),
    p = i
      .Ik({
        type: i.eu("create-3d-preview-node"),
        nodeRef: s,
        title: i.Yj().trim().min(1).max(120),
        referenceNodeRefs: i.YO(s).min(2).max(4),
        bounds: l,
      })
      .strict(),
    u = i
      .Ik({ type: i.eu("create-3d-model-node"), nodeRef: s, artifact: r.bd, bounds: l })
      .strict(),
    h = i
      .Ik({
        type: i.eu("connect-nodes"),
        sourceNodeId: i.Yj().trim().min(1).optional(),
        sourceNodeRef: s.optional(),
        targetNodeRef: s,
      })
      .strict()
      .refine((e) => !!e.sourceNodeId != !!e.sourceNodeRef, {
        message: "连接命令必须且只能指定一个来源节点",
      }),
    g = i.Ik({ type: i.eu("set-recommended-result"), nodeRef: s }).strict(),
    f = i.Ik({ type: i.eu("focus-results"), nodeRefs: i.YO(s).min(1) }).strict(),
    x = i.gM("type", [c, d, m, p, u, h, g, f]),
    v = i.Ik({ id: o, taskId: r.f1, createdAt: n.w$(), commands: i.YO(x).min(1) }).strict(),
    y = i
      .Ik({ commandIndex: i.ai().int().nonnegative().optional(), message: i.Yj().trim().min(1) })
      .strict(),
    b = i
      .Ik({
        batchId: o,
        taskId: r.f1,
        status: i.k5(["applied", "partial", "rejected"]),
        resultNodeIds: i.YO(i.Yj().trim().min(1)),
        artifactNodeIds: i.g1(i.Yj(), i.Yj().trim().min(1)),
        errors: i.YO(y),
      })
      .strict();
};
export default factory;
