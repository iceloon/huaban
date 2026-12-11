// Webpack 65098
const factory = (e, t, a) => {
  a.d(t, {
    Bc: () => r,
    LP: () => f,
    Mq: () => g,
    XV: () => l,
    g9: () => n,
    gn: () => x,
    yM: () => s,
  });
  var i = a(38731);
  let n = "asui-canvas-flow",
    r = 1,
    s = { width: 400, height: 225 },
    o = i.k5([
      "image",
      "video",
      "text",
      "frame",
      "annotation",
      "agent-prompt",
      "model-annotation",
      "style",
      "three-d",
      "director-station",
      "shot-breakdown",
      "video-transfer",
      "segment-reshoot",
      "shot-group",
      "unknown",
    ]);
  function l(e) {
    return (
      "image" !== e &&
      "video" !== e &&
      "frame" !== e &&
      "shot-breakdown" !== e &&
      "video-transfer" !== e &&
      "segment-reshoot" !== e &&
      "shot-group" !== e &&
      "director-station" !== e
    );
  }
  let c = i.Ik({
      kind: o,
      label: i.Yj().optional(),
      src: i.Yj().optional(),
      mediaType: i.k5(["image", "video"]).optional(),
      assetId: i.Yj().optional(),
      parentId: i.Yj().optional(),
      legacyType: i.Yj().optional(),
      meta: i.g1(i.Yj(), i.L5()),
    }),
    d = i.Ik({
      id: i.Yj().min(1),
      type: o,
      position: i.Ik({ x: i.ai(), y: i.ai() }),
      width: i.ai().positive().optional(),
      height: i.ai().positive().optional(),
      parentId: i.Yj().min(1).optional(),
      data: c,
    }),
    m = i.Ik({
      kind: i.k5(["source-link", "version-link", "video-link", "custom"]),
      meta: i.g1(i.Yj(), i.L5()),
    }),
    p = i.Ik({
      id: i.Yj().min(1),
      source: i.Yj().min(1),
      target: i.Yj().min(1),
      type: i.Yj().optional(),
      data: m,
    }),
    u = i.Ik({ x: i.ai(), y: i.ai(), zoom: i.ai().positive() }),
    h = i.Ik({
      format: i.eu(n),
      version: i.eu(r),
      nodes: i.YO(d),
      edges: i.YO(p),
      viewport: u,
      legacyDocument: i.Yj().optional(),
    });
  function g(e) {
    let t = new Map(e.map((e) => [e.id, e])),
      a = [],
      i = new Set(),
      n = new Set(),
      r = (e) => {
        if (!i.has(e.id)) {
          if (n.has(e.id)) {
            (a.push(e), i.add(e.id));
            return;
          }
          if ((n.add(e.id), e.parentId)) {
            let a = t.get(e.parentId);
            a && r(a);
          }
          (n.delete(e.id), i.has(e.id) || (a.push(e), i.add(e.id)));
        }
      };
    return (e.forEach(r), a);
  }
  function f(e) {
    return h.parse(JSON.parse(e));
  }
  function x(e) {
    return JSON.stringify(h.parse(e));
  }
};
export default factory;
