// Webpack 82817
const factory = (e, t, a) => {
  a.d(t, { A2: () => m, KX: () => d });
  var i = a(38731);
  let n = i.PV([i.ai().finite(), i.ai().finite(), i.ai().finite()]),
    r = i.Yj().regex(/^#[0-9A-Fa-f]{6}$/),
    s = i.k5([
      "box",
      "sphere",
      "ellipsoid",
      "cylinder",
      "cone",
      "capsule",
      "torus",
      "tube",
      "lathe",
      "extrude",
    ]),
    o = i.PV([i.ai().finite(), i.ai().finite()]),
    l = i
      .Ik({
        radiusTop: i.ai().positive().max(20).optional(),
        radiusBottom: i.ai().positive().max(20).optional(),
        radius: i.ai().positive().max(20).optional(),
        length: i.ai().positive().max(20).optional(),
        tubeRadius: i.ai().positive().max(10).optional(),
        path: i.YO(n).min(2).max(32).optional(),
        closed: i.zM().optional(),
        profile: i.YO(o).min(3).max(48).optional(),
        depth: i.ai().positive().max(20).optional(),
      })
      .strict(),
    c = i
      .Ik({
        id: i
          .Yj()
          .trim()
          .min(1)
          .max(80)
          .regex(/^[A-Za-z0-9_-]+$/),
        name: i.Yj().trim().min(1).max(120),
        primitive: s,
        primitiveOptions: l.optional(),
        parentId: i
          .Yj()
          .trim()
          .min(1)
          .max(80)
          .regex(/^[A-Za-z0-9_-]+$/)
          .optional(),
        position: n,
        rotation: n,
        scale: n.refine(
          (e) => e.every((e) => e > 0 && e <= 20),
          "3D component scale must be positive",
        ),
        color: r,
        roughness: i.ai().min(0).max(1),
        metalness: i.ai().min(0).max(1),
      })
      .strict()
      .superRefine((e, t) => {
        let a = e.primitiveOptions;
        ("tube" !== e.primitive ||
          a?.path ||
          t.addIssue({ code: "custom", message: "Tube geometry requires a path" }),
          ("lathe" !== e.primitive && "extrude" !== e.primitive) ||
            a?.profile ||
            t.addIssue({ code: "custom", message: `${e.primitive} geometry requires a profile` }));
      }),
    d = i
      .Ik({
        version: i.eu(1),
        mode: i.eu("procedural-three"),
        title: i.Yj().trim().min(1).max(120),
        sourceSummary: i.Yj().trim().min(1).max(2e3),
        qualityContract: i
          .Yj()
          .trim()
          .min(1)
          .max(1500)
          .default("按可见证据保持轮廓、比例、连接与材质分区。"),
        suitability: i.k5(["pass", "conditional"]),
        components: i.YO(c).min(1).max(64),
        camera: i.Ik({ position: n, target: n, fov: i.ai().min(20).max(70) }).strict(),
        lighting: i
          .Ik({
            ambientIntensity: i.ai().min(0).max(3),
            keyIntensity: i.ai().min(0).max(8),
            keyPosition: n,
          })
          .strict(),
        assumptions: i.YO(i.Yj().trim().min(1).max(300)).max(12),
      })
      .strict()
      .superRefine((e, t) => {
        let a = new Set(e.components.map((e) => e.id));
        for (let i of (a.size !== e.components.length &&
          t.addIssue({ code: "custom", message: "3D component IDs must be unique" }),
        e.components))
          (i.parentId &&
            !a.has(i.parentId) &&
            t.addIssue({ code: "custom", message: `Unknown 3D parent component: ${i.parentId}` }),
            i.parentId === i.id &&
              t.addIssue({ code: "custom", message: "A 3D component cannot parent itself" }));
      });
  function m(e) {
    return d.safeParse(e);
  }
};
export default factory;
