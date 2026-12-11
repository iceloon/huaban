// Webpack 80998
const factory = (e, t, r) => {
  r.d(t, {
    Co: () => j,
    Ev: () => l,
    HG: () => P,
    Nr: () => u,
    Q0: () => k,
    WU: () => d,
    fk: () => f,
    mY: () => _,
  });
  var a = r(38731),
    n = r(56002);
  function i(e) {
    return a
      .Yj()
      .refine(
        (t) =>
          t === t.toLowerCase() && t.startsWith(e) && a.uR().safeParse(t.slice(e.length)).success,
        { message: `Expected ${e}<uuid>` },
      );
  }
  function o(e) {
    return a.YO(e).refine((e) => new Set(e).size === e.length, { message: "IDs must be unique" });
  }
  let s = /^(?:con|prn|aux|nul|(?:com|lpt)(?:[1-9]|\u00b9|\u00b2|\u00b3))(?:\..*)?$/iu;
  function c(e) {
    return (
      e.length > 0 &&
      e === e.trim() &&
      "." !== e &&
      ".." !== e &&
      !/[\\/:<>"|?*]/u.test(e) &&
      !/[\u0000-\u001f\u007f-\u009f]/u.test(e) &&
      !/[. ]$/u.test(e) &&
      !s.test(e)
    );
  }
  let d = i("workspace-"),
    l = i("project-"),
    u = i("canvas-"),
    p = i("asset-"),
    f = a
      .Yj()
      .min(1)
      .max(255)
      .refine(c, { message: "Expected a safe cross-platform path segment" }),
    m = a.Yj().max(80).pipe(f),
    w = a
      .Yj()
      .max(1024)
      .refine(
        function (e) {
          return (
            !(0 === e.length || e.startsWith("/") || e.includes("\\")) && e.split("/").every(c)
          );
        },
        { message: "Expected a safe relative path" },
      ),
    h = a
      .Yj()
      .trim()
      .min(1)
      .max(256)
      .refine((e) => !e.includes("/") && !e.includes("\\"), {
        message: "Source node ID cannot contain path separators",
      }),
    y = null,
    g = null;
  function v(e) {
    return e >= 127462 && e <= 127487;
  }
  let k = a
      .Yj()
      .trim()
      .refine(
        (e) => {
          let t,
            r =
              null ===
              (t = (function () {
                let e = Intl.Segmenter;
                if ("function" != typeof e) return null;
                if (null !== y && g === e) return y;
                try {
                  return ((y = new e(void 0, { granularity: "grapheme" })), (g = e), y);
                } catch {
                  return null;
                }
              })())
                ? (function (e) {
                    let t = 0,
                      r = null,
                      a = !1,
                      n = 0;
                    for (let o of e) {
                      var i;
                      let e = o.codePointAt(0);
                      if (0 === t) {
                        ((t = 1), (a = 8205 === e), (n = +!!v(e)), (r = e));
                        continue;
                      }
                      if (8205 === e) {
                        ((a = !0), (n = 0), (r = e));
                        continue;
                      }
                      if (
                        a ||
                        /\p{Mark}/u.test(o) ||
                        ((i = e) >= 65024 && i <= 65039) ||
                        (i >= 917760 && i <= 917999) ||
                        (e >= 127995 && e <= 127999) ||
                        (e >= 917536 && e <= 917631)
                      ) {
                        ((a = !1), (r = e));
                        continue;
                      }
                      if (13 === r && 10 === e) {
                        ((n = 0), (r = e));
                        continue;
                      }
                      (v(e) ? (n % 2 == 0 && (t += 1), (n += 1)) : ((t += 1), (n = 0)), (r = e));
                    }
                    return t;
                  })(e)
                : Array.from(t.segment(e)).length;
          return r >= 1 && r <= 80;
        },
        { message: "Expected between 1 and 80 visible characters" },
      ),
    I = a.Yj().trim().min(1).max(120),
    b = n.w$(),
    j = a
      .Ik({
        schemaVersion: a.eu(1),
        id: d,
        name: k,
        projectIds: o(l),
        activeProjectId: l.nullable(),
        legacyProjectId: l.nullable(),
        createdAt: b,
        updatedAt: b,
      })
      .strict()
      .superRefine((e, t) => {
        (null === e.activeProjectId ||
          e.projectIds.includes(e.activeProjectId) ||
          t.addIssue({
            code: "custom",
            message: "Active project must be listed in projectIds",
            path: ["activeProjectId"],
          }),
          null === e.legacyProjectId ||
            e.projectIds.includes(e.legacyProjectId) ||
            t.addIssue({
              code: "custom",
              message: "Legacy project must be listed in projectIds",
              path: ["legacyProjectId"],
            }));
      }),
    _ = a
      .Ik({
        schemaVersion: a.eu(1),
        id: l,
        name: k,
        icon: a.Yj().trim().min(1).max(64),
        canvasIds: o(u),
        activeCanvasId: u,
        kind: a.k5(["standard", "legacy-root"]),
        status: a.k5(["active", "trashed"]),
        createdAt: b,
        updatedAt: b,
      })
      .strict()
      .superRefine((e, t) => {
        e.canvasIds.includes(e.activeCanvasId) ||
          t.addIssue({
            code: "custom",
            message: "Active canvas must be listed in canvasIds",
            path: ["activeCanvasId"],
          });
      }),
    P = a
      .Ik({
        schemaVersion: a.eu(1),
        id: u,
        name: k,
        file: f,
        order: a.ai().int().nonnegative(),
        createdAt: b,
        updatedAt: b,
      })
      .strict(),
    A = { image: ["images"], video: ["videos"], markdown: ["notes"] };
  function x(e, t) {
    return e.length > t.length && t.every((t, r) => e[r] === t);
  }
  let T = a
      .Ik({
        schemaVersion: a.eu(1),
        id: p,
        kind: a.k5(["image", "video", "markdown", "prompt"]),
        name: I,
        relativePath: w,
        categoryId: m.nullable(),
        tags: a.YO(a.Yj().trim().min(1).max(80)),
        sourceProjectId: l.nullable(),
        sourceCanvasId: u.nullable(),
        sourceNodeId: h.nullable(),
        byteSize: a.ai().int().nonnegative(),
        width: a.ai().int().positive().nullable(),
        height: a.ai().int().positive().nullable(),
        status: a.k5(["active", "missing", "trashed"]),
        createdAt: b,
        updatedAt: b,
      })
      .strict()
      .superRefine((e, t) => {
        (!(function (e, t) {
          let r = t.split("/");
          if ("prompt" === e) return x(r, ["library", "prompts"]);
          let [a] = A[e],
            n = "markdown" === e ? "documents" : a;
          return (
            x(r, [a]) ||
            x(r, ["library", n]) ||
            ("projects" === r[0] && l.safeParse(r[1]).success && x(r.slice(2), [a]))
          );
        })(e.kind, e.relativePath) &&
          t.addIssue({
            code: "custom",
            message: "Asset path does not match its kind or an allowed asset directory",
            path: ["relativePath"],
          }),
          null !== e.sourceCanvasId &&
            null === e.sourceProjectId &&
            t.addIssue({
              code: "custom",
              message: "A source canvas requires a source project",
              path: ["sourceCanvasId"],
            }),
          null !== e.sourceNodeId &&
            null === e.sourceCanvasId &&
            t.addIssue({
              code: "custom",
              message: "A source node requires a source canvas",
              path: ["sourceNodeId"],
            }));
      }),
    S = a
      .Ik({ id: m, name: I, icon: a.Yj().trim().min(1).max(64), order: a.ai().int().nonnegative() })
      .strict();
  (a
    .Ik({
      schemaVersion: a.eu(1),
      categories: a
        .YO(S)
        .refine((e) => new Set(e.map(({ id: e }) => e)).size === e.length, {
          message: "Category IDs must be unique",
        }),
      assets: a
        .YO(T)
        .refine((e) => new Set(e.map(({ id: e }) => e)).size === e.length, {
          message: "Asset IDs must be unique",
        }),
      updatedAt: b,
    })
    .strict()
    .superRefine((e, t) => {
      let r = new Set(e.categories.map(({ id: e }) => e));
      e.assets.forEach((e, a) => {
        null === e.categoryId ||
          r.has(e.categoryId) ||
          t.addIssue({
            code: "custom",
            message: "Asset category must exist in categories",
            path: ["assets", a, "categoryId"],
          });
      });
    }),
    Object.freeze(
      [
        { id: "asset-category-people", name: "人物", icon: "user", order: 0 },
        { id: "asset-category-scenes", name: "场景", icon: "landscape", order: 1 },
        { id: "asset-category-products", name: "商品", icon: "package", order: 2 },
        { id: "asset-category-styles", name: "风格", icon: "palette", order: 3 },
      ].map((e) => Object.freeze({ ...e })),
    ));
};
export default factory;
