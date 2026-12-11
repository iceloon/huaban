// Webpack 56774 · Contains API path literal(s); see index
const factory = (e, t, r) => {
  let a;
  r.d(t, {
    Q$: () => w,
    ap: () => u,
    B9: () => S,
    rG: () => N,
    vV: () => E,
    H7: () => T,
    Y4: () => y,
    lJ: () => m,
    wW: () => P,
    sx: () => A,
  });
  var n = r(46964);
  let { rE: i } = { rE: "2.3.1.4" },
    o = Promise.resolve(),
    s = 0,
    c = { path: "", id: "" };
  function d() {
    if ("u" > typeof location)
      return (
        (c.path === location.pathname && c.id) ||
          (c = { path: location.pathname, id: crypto.randomUUID() }),
        c.id
      );
  }
  let l = "";
  function u(e) {
    (l !== e || c.path !== location.pathname) &&
      ((l = e), (c = { path: location.pathname, id: crypto.randomUUID() }));
  }
  let p = new WeakMap(),
    f = new Map();
  function m(e, t) {
    let r = p.get(e);
    r && t && (f.set(t, r), f.size > 200 && f.delete(f.keys().next().value));
  }
  function w(e, t) {
    let r = f.get(e);
    r && (f.delete(e), f.set(t, r));
  }
  function h(e) {
    return e ? f.get(e) : void 0;
  }
  function y(e, t) {
    let r = h(t);
    r && A({ type: e, resultTaskId: r });
  }
  let g = { id: "", at: 0 };
  function v() {
    let e = Date.now();
    try {
      let e = JSON.parse(sessionStorage.getItem("asui-analytics-session") ?? "null");
      e &&
        "string" == typeof e.id &&
        /^[a-f0-9-]{36}$/i.test(e.id) &&
        Number.isFinite(e.at) &&
        (g = e);
    } catch {}
    ((!g.id || e - g.at > 18e5) && (g.id = crypto.randomUUID()), (g.at = e));
    try {
      sessionStorage.setItem("asui-analytics-session", JSON.stringify(g));
    } catch {}
    return g.id;
  }
  function k(e) {
    if (s >= 100) return Promise.resolve(new Response(null, { status: 429 }));
    let t = v(),
      r = e.map((e) => ({
        flowId: d(),
        ...e,
        sessionId: e.sessionId ?? t,
        page: e.page ?? (0, n.gQ)(location.pathname),
        version: i,
      })),
      a = r.length > 1 ? { events: r } : r[0];
    s++;
    let c = o
      .catch(() => void 0)
      .then(() =>
        fetch("/api/telemetry", {
          method: "POST",
          credentials: "same-origin",
          keepalive: !0,
          signal: AbortSignal.timeout(1e4),
          ...(a
            ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) }
            : {}),
        }),
      );
    return (
      (o = c
        .catch(() => void 0)
        .finally(() => {
          s--;
        })),
      c
    );
  }
  let I = [],
    b = !1;
  function j() {
    if ((a && clearTimeout(a), (a = void 0), !I.length)) return;
    let e = I;
    ((I = []), k(e).catch(() => void 0));
  }
  function _() {
    if ((a && clearTimeout(a), (a = void 0), !I.length)) return;
    let e = I.map((e) => ({ ...e, version: i }));
    I = [];
    let t = JSON.stringify(1 === e.length ? e[0] : { events: e });
    try {
      if (navigator.sendBeacon?.("/api/telemetry", new Blob([t], { type: "application/json" })))
        return;
      fetch("/api/telemetry", {
        method: "POST",
        credentials: "same-origin",
        keepalive: !0,
        headers: { "Content-Type": "application/json" },
        body: t,
      }).catch(() => void 0);
    } catch {}
  }
  function P(e) {
    return (j(), k(e ? [e] : []));
  }
  function A(e) {
    try {
      let t = {
        ...e,
        id: e.id ?? crypto.randomUUID(),
        flowId: d(),
        page: (0, n.gQ)(location.pathname),
        sessionId: v(),
      };
      ["style_exposed", "style_searched", "performance_sample"].includes(e.type)
        ? (b || (window.addEventListener("pagehide", _), (b = !0)),
          I.push(t),
          I.length >= 25 ? j() : (a ??= setTimeout(j, 150)))
        : P(t).catch(() => void 0);
    } catch {}
  }
  let x = new Map();
  async function T(e, t, r) {
    let a = crypto.randomUUID(),
      n = new Headers(t.headers);
    (n.set("x-asui-task-id", a), n.set("x-asui-session-id", v()));
    let i = d();
    i && n.set("x-asui-flow-id", i);
    let o = r ? x.get(r) : void 0;
    (o && n.set("x-asui-parent-task-id", o),
      A({ type: "generation_submitted", taskId: a, parentTaskId: o }));
    let s = Date.now();
    try {
      let i = await fetch(e, { ...t, headers: n });
      return (
        p.set(i, a),
        A({
          type: "performance_sample",
          taskId: a,
          metric: "generation_wait",
          durationMs: Date.now() - s,
        }),
        r && (i.ok ? x.delete(r) : x.set(r, a), x.size > 100 && x.delete(x.keys().next().value)),
        i
      );
    } catch (n) {
      r && (x.set(r, a), x.size > 100 && x.delete(x.keys().next().value));
      let e = t.signal?.aborted || (n instanceof Error && "AbortError" === n.name);
      throw (
        A({
          type: e ? "generation_cancelled" : "generation_transport_failed",
          taskId: a,
          errorCode: e ? "cancelled" : "network",
        }),
        n
      );
    }
  }
  function S(e = 1, t) {
    let r = crypto.randomUUID(),
      a = Date.now(),
      n = h(t);
    return (
      A({ type: "export_started", taskId: r, count: e, resultTaskId: n }),
      {
        ready(t) {
          A({
            type: "export_ready",
            taskId: r,
            count: e,
            resultTaskId: n,
            format: t,
            durationMs: Date.now() - a,
          });
        },
        failed() {
          A({
            type: "export_failed",
            taskId: r,
            count: e,
            resultTaskId: n,
            errorCode: "export_failed",
            durationMs: Date.now() - a,
          });
        },
      }
    );
  }
  function E(e) {
    let t = crypto.randomUUID(),
      r = Date.now(),
      a = !1;
    A({ type: "feature_started", feature: e, taskId: t });
    let n = (n) => {
      a || ((a = !0), A({ type: n, feature: e, taskId: t, durationMs: Date.now() - r }));
    };
    return {
      success: () => n("feature_succeeded"),
      failed: () => n("feature_failed"),
      cancelled: () => n("feature_cancelled"),
    };
  }
  async function N(e, t, r) {
    let a = E(e);
    try {
      let e = await fetch(t, r);
      return (e.ok ? a.success() : a.failed(), e);
    } catch (e) {
      throw (r.signal?.aborted ? a.cancelled() : a.failed(), e);
    }
  }
};
export default factory;
