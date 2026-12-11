// Webpack 92635 · LayerD decompose and repair requests
const factory = (e, t, a) => {
  a.d(t, { mG: () => g, Vb: () => f });
  var i = a(38731);
  let n = i.Yj().startsWith("data:image/png;base64,"),
    r = i.k5(["coarse", "balanced", "fine"]),
    s = i.Ik({
      x: i.ai().int().nonnegative(),
      y: i.ai().int().nonnegative(),
      width: i.ai().int().positive(),
      height: i.ai().int().positive(),
    }),
    o = s.extend({ id: i.Yj().trim().min(1).max(128) }),
    l = i.Ik({
      imageSrc: i.Yj().trim().min(1),
      maxIterations: i.ai().int().min(1).max(5).default(3),
      processSize: i.ai().int().min(256).max(2048).default(1024),
      granularity: r.optional(),
      repairBackground: i.zM().optional(),
      selectedCandidates: i.YO(o).min(1).max(64).optional(),
    }),
    c = i.Ik({ id: i.Yj().trim().min(1), order: i.ai().int().nonnegative(), bounds: s, image: n });
  (i
    .Ik({
      width: i.ai().int().positive(),
      height: i.ai().int().positive(),
      background: n,
      layers: i.YO(c).max(64),
    })
    .superRefine((e, t) => {
      e.layers.forEach((a, i) => {
        (a.bounds.x + a.bounds.width > e.width || a.bounds.y + a.bounds.height > e.height) &&
          t.addIssue({
            code: "custom",
            path: ["layers", i, "bounds"],
            message: "Layer bounds must fit inside the decomposition canvas",
          });
      });
    }),
    i.Ik({
      width: i.ai().int().positive(),
      height: i.ai().int().positive(),
      repairedBackground: n,
      removedLayerIds: i.YO(i.Yj().trim().min(1)).max(4096),
      recompositedLayerIds: i.YO(i.Yj().trim().min(1)).max(4096),
      edgeMeanAbsoluteError: i.ai().finite().nonnegative(),
    }));
  let d = i.Ik({
      candidateId: i.Yj().trim().min(1).max(128),
      order: i.ai().int().nonnegative(),
      width: i.ai().int().positive(),
      height: i.ai().int().positive(),
      image: n,
      layerIds: i.YO(i.Yj().trim().min(1)).min(1).max(64),
    }),
    m = i.Ik({
      width: i.ai().int().positive(),
      height: i.ai().int().positive(),
      repairedBackground: n.nullable(),
      slices: i.YO(d).max(64),
      unmatchedCandidateIds: i.YO(i.Yj().trim().min(1).max(128)).max(64),
      removedLayerIds: i.YO(i.Yj().trim().min(1)).max(4096),
      recompositedLayerIds: i.YO(i.Yj().trim().min(1)).max(4096),
      edgeMeanAbsoluteError: i.ai().finite().nonnegative(),
      backgroundWarning: i.Yj().trim().min(1).nullable(),
    }),
    p = i.Ik({
      imageSrc: i.Yj().trim().min(1),
      slices: i
        .YO(i.Ik({ candidate: o, foreground: n }))
        .min(1)
        .max(64),
    }),
    u = i.Ik({
      width: i.ai().int().positive(),
      height: i.ai().int().positive(),
      repairedBackground: n.nullable(),
      repairedCandidateIds: i.YO(i.Yj().trim().min(1).max(128)).max(64),
      unrepairedCandidateIds: i.YO(i.Yj().trim().min(1).max(128)).max(64),
      backgroundWarning: i.Yj().trim().min(1).nullable(),
    });
  async function h(e) {
    let t = await fetch("/api/layerd/decompose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
      }),
      a = await t.json().catch(() => ({}));
    if (!t.ok) throw Error(a.error ?? "LayerD 分解失败");
    return a;
  }
  async function g({ imageSrc: e, slices: t }) {
    let a = p.parse({ imageSrc: e, slices: t }),
      i = await fetch("/api/layerd/repair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(a),
      }),
      n = await i.json().catch(() => ({}));
    if (!i.ok) throw Error(n.error ?? "LayerD 遮罩背景修复失败");
    let r = u.safeParse(n);
    if (!r.success) throw Error("LayerD 返回了无效的遮罩背景修复结果");
    return r.data;
  }
  async function f({
    imageSrc: e,
    selectedCandidates: t,
    repairBackground: a,
    maxIterations: i = 3,
    processSize: n = 1024,
  }) {
    let r = l.parse({
        imageSrc: e,
        maxIterations: i,
        processSize: n,
        repairBackground: a,
        selectedCandidates: t,
      }),
      s = m.safeParse(await h(r));
    if (!s.success) throw Error("LayerD 返回了无效的切图结果");
    return s.data;
  }
};
export default factory;
