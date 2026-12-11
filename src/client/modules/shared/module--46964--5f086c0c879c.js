// Webpack 46964
const factory = (e, t, r) => {
  r.d(t, { gQ: () => o });
  var a = r(38731),
    n = r(56002);
  let i = a.k5(["home", "projects", "canvas", "styles", "assets", "settings", "other"]);
  function o(e) {
    return "/" === e
      ? "home"
      : "/projects" === e
        ? "projects"
        : e.startsWith("/projects/") || "/legacy" === e
          ? "canvas"
          : "/styles" === e
            ? "styles"
            : "/assets" === e
              ? "assets"
              : "/settings" === e
                ? "settings"
                : "other";
  }
  let s = [
    "page_view",
    "canvas_created",
    "canvas_opened",
    "style_viewed",
    "style_applied",
    "generation_submitted",
    "generation_cancelled",
    "generation_transport_failed",
    "export_started",
    "export_ready",
    "export_failed",
    "upload_failed",
    "save_failed",
    "page_error",
    "style_exposed",
    "style_searched",
    "style_filtered",
    "result_viewed",
    "result_edited",
    "feature_started",
    "feature_succeeded",
    "feature_failed",
    "feature_cancelled",
    "performance_sample",
  ];
  a.Ik({
    id: a.uR(),
    type: a.k5(s),
    sessionId: a.uR().optional(),
    page: i.optional(),
    version: a
      .Yj()
      .regex(/^\d+\.\d+\.\d+(?:\.\d+)?$/)
      .optional(),
    taskId: a.uR().optional(),
    parentTaskId: a.uR().optional(),
    flowId: a.uR().optional(),
    resultTaskId: a.uR().optional(),
    category: a.Yj().max(120).optional(),
    queryLength: a.ai().int().min(0).max(1e4).optional(),
    resultCount: a.ai().int().min(0).max(1e6).optional(),
    feature: a
      .k5([
        "image",
        "image-edit",
        "ui-kit",
        "video",
        "video-depth",
        "camera-motion",
        "slicing",
        "layering",
        "outpaint",
        "cutout",
        "crop",
        "adjustment",
      ])
      .optional(),
    metric: a.k5(["canvas_ready", "generation_wait", "save_duration"]).optional(),
    styleId: a
      .Yj()
      .min(1)
      .max(256)
      .refine((e) => !/[\u0000-\u001f\u007f]/.test(e))
      .optional(),
    format: a.k5(["png", "jpg", "webp", "zip", "other"]).optional(),
    count: a.ai().int().min(1).max(1e4).optional(),
    durationMs: a.ai().int().min(0).max(864e5).optional(),
    errorCode: a
      .k5(["network", "cancelled", "read_failed", "write_failed", "export_failed", "unexpected"])
      .optional(),
    source: a.k5(["library", "canvas", "workspace"]).optional(),
  })
    .strict()
    .extend({ type: a.k5([...s, "generation_started"]), visitorId: a.uR(), receivedAt: n.w$() });
};
export default factory;
