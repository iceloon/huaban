// Webpack 94431 · Slicing recovery manifest storage
const factory = (e, t, a) => {
  a.d(t, { Bh: () => s, Hy: () => o, KH: () => l, gC: () => r });
  var i = a(14569);
  let n = "asui-ai-slicing:";
  function r(e) {
    let t = i.HZ.parse(e);
    if (
      [
        ...t.tasks.flatMap((e) => [e.artifact, ...e.attemptsLog.map((e) => e.artifact)]),
        t.backgroundTask.artifact,
        ...t.backgroundTask.attemptsLog.map((e) => e.artifact),
      ]
        .filter(Boolean)
        .some((e) => !e.src.startsWith("/canvas-assets/"))
    )
      throw Error("AI 切图恢复清单只能保存本地资产引用");
    return JSON.stringify(t);
  }
  function s(e) {
    try {
      return (window.sessionStorage.setItem(`${n}${e.sessionId}`, r(e)), !0);
    } catch (e) {
      return (console.warn("[ai-slicing] 无法保存任务恢复清单", e), !1);
    }
  }
  function o(e) {
    let t = e ?? window.sessionStorage;
    if (!t) return [];
    let a = [];
    for (let e = 0; e < t.length; e += 1) {
      let r = t.key(e);
      if (!r?.startsWith(n)) continue;
      let s = t.getItem(r);
      if (s)
        try {
          a.push(i.HZ.parse(JSON.parse(s)));
        } catch {}
    }
    return a.sort((e, t) => t.updatedAt.localeCompare(e.updatedAt));
  }
  function l(e) {
    window.sessionStorage.removeItem(`${n}${e}`);
  }
};
export default factory;
