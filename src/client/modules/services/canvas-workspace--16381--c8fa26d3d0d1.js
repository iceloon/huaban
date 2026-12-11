// Webpack 16381 · Contains API path literal(s); see index
const factory = (e, t, r) => {
  let a, n;
  r.d(t, {
    A1: () => $,
    BR: () => s,
    CQ: () => A,
    DT: () => v,
    F4: () => l,
    KD: () => k,
    Ke: () => S,
    OB: () => O,
    Qk: () => E,
    dy: () => P,
    ee: () => g,
  });
  var i = r(767),
    o = r(50578);
  let s = "asui:canvas-workspace-changed",
    c = "handles",
    d = "active-directory";
  function l() {
    let e = "local".trim().toLowerCase();
    return "local" === e || "server" === e ? e : "local";
  }
  function u() {
    return (
      n ||
      (n = new Promise((e, t) => {
        let r = indexedDB.open("asui-canvas-workspace", 1);
        ((r.onupgradeneeded = () => {
          r.result.objectStoreNames.contains(c) || r.result.createObjectStore(c);
        }),
          (r.onsuccess = () => e(r.result)),
          (r.onerror = () => t(r.error ?? Error("无法读取工作空间配置"))));
      }))
    );
  }
  async function p() {
    if (a) return a;
    if (window && globalThis.indexedDB) {
      try {
        let e = await u();
        a = await new Promise((t, r) => {
          let a = e.transaction(c, "readonly").objectStore(c).get(d);
          ((a.onsuccess = () => t(a.result)), (a.onerror = () => r(a.error)));
        });
      } catch {
        a = void 0;
      }
      return a;
    }
  }
  async function f(e) {
    let t = await u();
    (await new Promise((r, a) => {
      let n = t.transaction(c, "readwrite").objectStore(c).put(e, d);
      ((n.onsuccess = () => r()), (n.onerror = () => a(n.error)));
    }),
      (a = e));
  }
  async function m(e) {
    return e.queryPermission ? e.queryPermission({ mode: "readwrite" }) : "granted";
  }
  function w() {
    if ("server" === l()) return !1;
    let e = window;
    return !!(e?.showDirectoryPicker && globalThis.indexedDB && (e.isSecureContext ?? !0));
  }
  async function h() {
    let e = await fetch("/api/canvas-workspace", { cache: "no-store" }),
      t = await e.json();
    if (!e.ok) throw Error(t.error ?? "无法读取本地工作空间");
    return t;
  }
  async function y(e = 1200) {
    return Promise.race([p(), new Promise((t) => window.setTimeout(() => t(void 0), e))]);
  }
  async function g() {
    if (w()) {
      let e = await y();
      if (e)
        return {
          supported: !0,
          name: e.name,
          permission: await m(e),
          source: "browser",
          mode: "browser",
        };
    }
    if ("server" !== l()) {
      let e = w();
      return {
        supported: e,
        permission: e ? "unselected" : "unsupported",
        source: "browser",
        mode: "browser",
      };
    }
    try {
      let e = await h();
      return {
        supported: !!e.supported,
        name: e.name,
        permission: e.configured ? "granted" : "unselected",
        source: "server",
        mode: "server",
      };
    } catch {
      return { supported: !1, permission: "unsupported" };
    }
  }
  async function v() {
    if (w()) {
      let e = window?.showDirectoryPicker;
      if (!e) throw Error("当前浏览器不支持选择工作空间文件夹");
      let t = await e({ id: "asui-canvas-workspace", mode: "readwrite", startIn: "documents" });
      if (
        "granted" !== (await m(t)) &&
        "granted" !== (await t.requestPermission?.({ mode: "readwrite" }))
      )
        throw Error("未获得工作空间文件夹的读写权限");
      return (
        await f(t),
        window.dispatchEvent(new CustomEvent(s)),
        { supported: !0, name: t.name, permission: "granted", mode: "browser" }
      );
    }
    if ("server" !== l())
      throw Error("当前浏览器不支持选择本地工作空间文件夹，请使用支持文件夹访问的安全浏览器");
    let e = await fetch("/api/canvas-workspace", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "choose" }),
      }),
      t = await e.json();
    if (!e.ok || !t.configured) throw Error(t.error ?? "工作空间选择失败");
    return (
      window.dispatchEvent(new CustomEvent(s)),
      { supported: !0, name: t.name, permission: "granted", source: "server", mode: "server" }
    );
  }
  async function k(e) {
    if ("server" !== l()) throw Error("当前工作空间保存在用户电脑上，请在本地打开所选文件夹");
    let t = await fetch("/api/canvas-workspace", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "open", ...(e ? { workspaceId: e } : {}) }),
      }),
      r = await t.json();
    if (!t.ok) throw Error(r.error ?? "无法打开当前工作空间文件夹");
  }
  function I(e, t) {
    return (
      e
        .normalize("NFKC")
        .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 96) || t
    );
  }
  function b(e) {
    let t = e.split(";")[0].trim().toLowerCase();
    return "image/jpeg" === t
      ? "jpg"
      : "image/webp" === t
        ? "webp"
        : "image/svg+xml" === t
          ? "svg"
          : "video/webm" === t
            ? "webm"
            : t.startsWith("video/")
              ? "mp4"
              : "png";
  }
  async function j(e, t, r, a) {
    let n = e;
    for (let e of t) n = await n.getDirectoryHandle(I(e, "assets"), { create: !0 });
    let i = await n.getFileHandle(I(r, "untitled"), { create: !0 }),
      o = await i.createWritable();
    (await o.write(a), await o.close());
  }
  async function _() {
    if (!w()) return;
    let e = await p();
    if (e && (await m(e)) === "granted") return e;
  }
  async function P() {
    return _();
  }
  async function A() {
    if (!w()) return g();
    let e = await p();
    if (!e) return g();
    let t = await m(e);
    if ("granted" !== ("granted" === t ? t : await e.requestPermission?.({ mode: "readwrite" })))
      throw Error("未获得工作空间文件夹的读写权限");
    return (
      window.dispatchEvent(new CustomEvent(s)),
      { supported: !0, name: e.name, permission: "granted", source: "browser" }
    );
  }
  async function x(e, t, r) {
    let a = await _();
    return a
      ? (await j(a, e, t, r), !0)
      : "server" === l() &&
          "string" == typeof r &&
          (
            await fetch("/api/canvas-workspace", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                action: "write-text",
                directories: e,
                fileName: t,
                content: r,
              }),
            })
          ).ok;
  }
  async function T(e, t, r, a) {
    if (e) return (await j(e, t, r, a), !0);
    if ("server" !== l()) throw Error("本地工作空间授权已失效，请重新授权后保存");
    let n = new o.Q(),
      i = [...t, r];
    return ("string" == typeof a ? await n.writeText(i, a) : await n.writeBlob(i, a), !0);
  }
  async function S(e, t) {
    if (void 0 === t) return x([], "canvas.tldr", e);
    let r = (0, i.LP)("document", t);
    return "projects" !== r.directories[0]
      ? x(r.directories, r.fileName, e)
      : T(await _(), r.directories, r.fileName, e);
  }
  async function E(e, t, r, a) {
    if (void 0 === a)
      return x(
        ["notes"],
        `${I(`${e}-${t}`, "canvas-note")}.md`,
        `# ${t}

${r.trim()}
`,
      );
    let n = (0, i.LP)("note", a),
      o = `${I(`${e}-${t}`, "canvas-note")}.md`,
      s = `# ${t}

${r.trim()}
`;
    return "projects" !== n.directories[0]
      ? x(n.directories, o, s)
      : T(await _(), n.directories, o, s);
  }
  async function N(e) {
    let t = await fetch(e);
    if (!t.ok) throw Error(`资产读取失败：${t.status}`);
    return t.blob();
  }
  async function O(e, t) {
    if (void 0 === t) {
      let t = await _();
      if (t) {
        let r = await N(e.src),
          a = b(r.type),
          n = `${I(e.versionId, "image")}.${a}`;
        return (await j(t, ["images"], n, r), !0);
      }
      return (
        "server" === l() &&
        (
          await fetch("/api/canvas-workspace", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              action: "write-asset",
              kind: "image",
              id: e.versionId,
              src: e.src,
            }),
          })
        ).ok
      );
    }
    let r = (0, i.LP)("image", t),
      a = await _();
    if ("projects" !== r.directories[0]) {
      if (a) {
        let t = await N(e.src),
          n = b(t.type),
          i = `${I(e.versionId, "image")}.${n}`;
        return (await j(a, r.directories, i, t), !0);
      }
      return (
        "server" === l() &&
        (
          await fetch("/api/canvas-workspace", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              action: "write-asset",
              kind: "image",
              id: e.versionId,
              src: e.src,
            }),
          })
        ).ok
      );
    }
    let n = await N(e.src),
      o = b(n.type),
      s = `${I(e.versionId, "image")}.${o}`;
    return T(a, r.directories, s, n);
  }
  async function $(e, t, r) {
    if (void 0 === r) {
      let r = await _();
      if (r) {
        let a = await N(e),
          n = b(a.type || "video/mp4"),
          i = `${I(t, "video")}.${n}`;
        return (await j(r, ["videos"], i, a), !0);
      }
      return (
        "server" === l() &&
        (
          await fetch("/api/canvas-workspace", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ action: "write-asset", kind: "video", id: t, src: e }),
          })
        ).ok
      );
    }
    let a = (0, i.LP)("video", r),
      n = await _();
    if ("projects" !== a.directories[0]) {
      if (n) {
        let r = await N(e),
          i = b(r.type || "video/mp4"),
          o = `${I(t, "video")}.${i}`;
        return (await j(n, a.directories, o, r), !0);
      }
      return (
        "server" === l() &&
        (
          await fetch("/api/canvas-workspace", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ action: "write-asset", kind: "video", id: t, src: e }),
          })
        ).ok
      );
    }
    let o = await N(e),
      s = b(o.type || "video/mp4"),
      c = `${I(t, "video")}.${s}`;
    return T(n, a.directories, c, o);
  }
};
export default factory;
