// Webpack 16932
const factory = (e, t, a) => {
  a.d(t, { Hz: () => d, MJ: () => o, ML: () => l, _W: () => c, gY: () => p, wI: () => u });
  var i = a(38731);
  a(42128);
  let n = i.Ik({ type: i.eu("text"), text: i.Yj() }),
    r = i.Ik({
      type: i.eu("camera-motion"),
      occurrenceId: i.Yj().trim().min(1).max(128),
      presetId: i.Yj().trim().min(1).max(128).optional(),
      label: i.Yj().trim().min(1).max(80),
      instruction: i.Yj().trim().min(1).max(600),
    }),
    s = i.gM("type", [n, r]),
    o = i.Ik({ version: i.eu(1), segments: i.YO(s).max(200) });
  function l(e = "") {
    return { version: 1, segments: e ? [{ type: "text", text: e }] : [] };
  }
  function c(e) {
    let t = [];
    for (let a of e.segments) {
      if ("text" === a.type) {
        if (!a.text) continue;
        let e = t.at(-1);
        e?.type === "text" ? (e.text += a.text) : t.push({ type: "text", text: a.text });
        continue;
      }
      let e = a.label.trim(),
        i = a.instruction.trim();
      e &&
        i &&
        t.push({
          type: "camera-motion",
          occurrenceId:
            a.occurrenceId.trim() ||
            ("u" > typeof crypto && "function" == typeof crypto.randomUUID
              ? `motion-${crypto.randomUUID()}`
              : `motion-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`),
          ...(a.presetId?.trim() ? { presetId: a.presetId.trim() } : {}),
          label: e,
          instruction: i,
        });
    }
    return { version: 1, segments: t };
  }
  function d(e, t = "") {
    let a = o.safeParse(e);
    return a.success ? c(a.data) : l(t);
  }
  function m(e) {
    return c(e).segments.filter((e) => "camera-motion" === e.type);
  }
  function p(e) {
    return m(e).map((e) => e.label);
  }
  function u(e) {
    let t = c(e),
      a = [],
      i = [],
      n = () => {
        (i.length &&
          a.push(
            (function (e) {
              if (1 === e.length) {
                let t = e[0];
                return `【运镜：${t.label}】${t.instruction}`;
              }
              return `【连续运镜：${e.map((e) => e.label).join(" → ")}】按顺序完成：${e.map((e) => `${e.label}（${e.instruction}）`).join("；")}`;
            })(i),
          ),
          (i = []));
      };
    for (let e of t.segments) {
      if ("camera-motion" === e.type) {
        i.push(e);
        continue;
      }
      (n(), e.text.trim() && a.push(e.text.trim()));
    }
    n();
    let r = t.segments.some((e) => "text" === e.type && !!e.text.trim()),
      s = i.length > 0 || m(t).length > 0;
    return a.length
      ? (!r && s && a.push("保持主体和场景一致"),
        s && a.push("镜头运动连续自然，衔接时平滑减速，避免无意切镜。"),
        a.join("\n"))
      : "";
  }
};
export default factory;
