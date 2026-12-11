// Webpack 73885 · WorkspaceProvider and session hook
const factory = (e, t, a) => {
  a.d(t, { WorkspaceProvider: () => W, hA: () => Y });
  var r = a(95155),
    n = a(12115),
    i = a(16381),
    s = a(56774),
    o = a(767),
    c = a(80998),
    d = a(88990);
  let l = new WeakMap();
  function u(e) {
    return `${JSON.stringify(e, null, 2)}
`;
  }
  function f(e, t) {
    if (e instanceof d.N3) return e;
    let a = new d.N3("TYPE_MISMATCH", t);
    return (Object.defineProperty(a, "cause", { configurable: !0, value: e }), a);
  }
  function w(e) {
    return new d.N3("TYPE_MISMATCH", e);
  }
  function p(e, t) {
    let a = c.Q0.safeParse(e);
    if (!a.success) throw w(`${t} must contain between 1 and 80 visible characters`);
    return a.data;
  }
  function h(e, t) {
    let a = c.mY.safeParse(e);
    if (!a.success) throw w(t);
    return a.data;
  }
  function y(e, t) {
    let a = c.HG.safeParse(e);
    if (!a.success) throw w(t);
    return a.data;
  }
  function v(e, t) {
    let a = c.Co.safeParse(e);
    if (!a.success) throw w(t);
    return a.data;
  }
  function m(e, t) {
    try {
      return JSON.parse(e);
    } catch {
      throw w(t);
    }
  }
  function T(e) {
    return ["projects", c.Ev.parse(e)];
  }
  function j(e) {
    return [".asui", "trash", c.Ev.parse(e)];
  }
  function I(e, t) {
    return "legacy-root" === e.kind ? (0, o.GK)() : (0, o.ny)(e.id, t.id);
  }
  function N(e) {
    return [Array.from(e), (0, d.TS)(e)];
  }
  function k(e, t) {
    return e.length === t.length && e.every((e, a) => e === t[a]);
  }
  function C(e, t) {
    return e.length > t.length && t.every((t, a) => e[a] === t);
  }
  function P(e, t) {
    return e instanceof Error && e.name === t;
  }
  function g(e) {
    return new d.N3("TYPE_MISMATCH", `Workspace handle does not support ${e}`);
  }
  function A(e, t) {
    if (e instanceof d.N3) throw e;
    if (P(e, "NotFoundError")) throw new d.N3("NOT_FOUND", "Workspace entry was not found");
    if (P(e, "TypeMismatchError")) throw new d.N3(t, "Workspace entry has the wrong type");
    if (P(e, "InvalidModificationError"))
      throw new d.N3("DIRECTORY_NOT_EMPTY", "Workspace directory is not empty");
    throw e;
  }
  class b {
    constructor(e) {
      this.root = e;
    }
    async readText(e) {
      let t = (0, d.Y_)(e),
        a = await this.findNode(t, "TYPE_MISMATCH", !0);
      if (null === a) return null;
      if ("directory" === a.kind)
        throw new d.N3("TYPE_MISMATCH", "Cannot read a directory as text");
      return (await this.readFile(a.handle)).text();
    }
    async writeText(e, t, a = {}) {
      let r = (0, d.Y_)(e),
        n = await this.findNode(r, "PATH_CONFLICT");
      if (n?.kind === "directory")
        throw new d.N3("PATH_CONFLICT", "Cannot replace a workspace directory with a file");
      if (!0 === a.backup && n?.kind === "file") {
        let e = await this.snapshot(n);
        await this.writeSnapshot((0, d.TS)(r), e);
      }
      await this.writeFile(r, new Blob([t]));
    }
    async readBlob(e) {
      let t = (0, d.Y_)(e),
        a = await this.findNode(t, "TYPE_MISMATCH", !0);
      if (null === a) return null;
      if ("directory" === a.kind)
        throw new d.N3("TYPE_MISMATCH", "Cannot read a directory as a Blob");
      let r = await this.readFile(a.handle);
      return r.slice(0, r.size, r.type);
    }
    async writeBlob(e, t) {
      let a = (0, d.Y_)(e),
        r = await this.findNode(a, "PATH_CONFLICT");
      if (r?.kind === "directory")
        throw new d.N3("PATH_CONFLICT", "Cannot replace a workspace directory with a file");
      await this.writeFile(a, t.slice(0, t.size, t.type));
    }
    async exists(e) {
      let t = (0, d.Y_)(e, { allowRoot: !0 });
      return 0 === t.length || (await this.findNode(t, "TYPE_MISMATCH", !0)) !== null;
    }
    async list(e) {
      let t,
        a = (0, d.Y_)(e, { allowRoot: !0 });
      if (0 === a.length) t = this.root;
      else {
        let e = await this.findNode(a, "TYPE_MISMATCH", !0);
        if (null === e) return [];
        if ("file" === e.kind) throw new d.N3("TYPE_MISMATCH", "Cannot list a workspace file");
        t = e.handle;
      }
      if (!t.entries) throw g("entries()");
      let r = [];
      for await (let [e, a] of t.entries())
        r.push({ name: e, kind: "directory" === a.kind ? "directory" : "file" });
      return r.sort((e, t) => (e.name < t.name ? -1 : +(e.name > t.name)));
    }
    async copy(e, t) {
      let a = (0, d.Y_)(e),
        r = (0, d.Y_)(t),
        n = await this.requiredNode(a);
      if (k(a, r)) return;
      this.assertDisjoint(a, r);
      let i = await this.findNode(r, "PATH_CONFLICT");
      if (null !== i && (await this.isSameEntry(n, i))) return;
      await this.assertNoAliasedOverlap(n, a, i, r);
      let s = await this.snapshot(n);
      await this.writeSnapshot(r, s);
    }
    async move(e, t) {
      let a = (0, d.Y_)(e),
        r = (0, d.Y_)(t),
        n = await this.requiredNode(a);
      if (k(a, r)) return;
      this.assertDisjoint(a, r);
      let i = await this.findNode(r, "PATH_CONFLICT");
      if (null !== i && (await this.isSameEntry(n, i))) return;
      (await this.assertNoAliasedOverlap(n, a, i, r), await this.requireRemoveCapability(a));
      let s = await this.snapshot(n);
      (await this.writeSnapshot(r, s), await this.removeNormalized(a, !0));
    }
    async remove(e, t = {}) {
      let a = (0, d.Y_)(e);
      await this.removeNormalized(a, !0 === t.recursive);
    }
    async readFile(e) {
      if (!e.getFile) throw g("getFile()");
      return e.getFile();
    }
    async findDirectory(e, t, a = "TYPE_MISMATCH", r = !1) {
      let n = this.root;
      for (let i of e)
        try {
          n = await n.getDirectoryHandle(i, { create: t });
        } catch (e) {
          if ((!t && P(e, "NotFoundError")) || (!t && r && P(e, "TypeMismatchError"))) return null;
          A(e, a);
        }
      return n;
    }
    async findNode(e, t = "TYPE_MISMATCH", a = !1) {
      let r = await this.findDirectory(e.slice(0, -1), !1, t, a);
      if (null === r) return null;
      let n = e.at(-1);
      try {
        return { kind: "file", handle: await r.getFileHandle(n) };
      } catch (e) {
        P(e, "NotFoundError") || P(e, "TypeMismatchError") || A(e, "TYPE_MISMATCH");
      }
      try {
        return { kind: "directory", handle: await r.getDirectoryHandle(n) };
      } catch (e) {
        if (P(e, "NotFoundError")) return null;
        A(e, "TYPE_MISMATCH");
      }
    }
    async requiredNode(e) {
      let t = await this.findNode(e, "TYPE_MISMATCH", !0);
      if (null === t) throw new d.N3("NOT_FOUND", "Workspace source was not found");
      return t;
    }
    async snapshot(e) {
      if ("file" === e.kind) {
        let t = await this.readFile(e.handle);
        return { kind: "file", content: t.slice(0, t.size, t.type) };
      }
      if (!e.handle.entries) throw g("entries()");
      let t = [];
      for await (let [a, r] of e.handle.entries()) {
        let e =
          "directory" === r.kind ? { kind: "directory", handle: r } : { kind: "file", handle: r };
        t.push([a, await this.snapshot(e)]);
      }
      return (t.sort(([e], [t]) => e.localeCompare(t)), { kind: "directory", entries: t });
    }
    async writeFile(e, t) {
      let a = await this.findDirectory(e.slice(0, -1), !0, "PATH_CONFLICT");
      if (null === a) throw new d.N3("PATH_CONFLICT", "Missing parent");
      try {
        let r = await a.getFileHandle(e.at(-1), { create: !0 });
        await this.writeFileHandle(r, t);
      } catch (e) {
        A(e, "PATH_CONFLICT");
      }
    }
    async writeSnapshot(e, t) {
      let a = await this.findNode(e, "PATH_CONFLICT"),
        r = null === a ? null : await this.snapshot(a),
        n = !1;
      try {
        (null !== a && (await this.removeNormalized(e, !0)),
          (n = !0),
          await this.writeSnapshotContents(e, t));
      } catch (t) {
        if (!n) throw t;
        try {
          (await this.removeNormalized(e, !0),
            null !== r && (await this.writeSnapshotContents(e, r)));
        } catch (a) {
          let e;
          throw (
            Object.defineProperty(
              (e = new d.N3(
                "PATH_CONFLICT",
                "Workspace destination could not be restored after a failed write",
              )),
              "cause",
              { value: AggregateError([t, a], "Workspace restoration failed") },
            ),
            e
          );
        }
        throw t;
      }
    }
    async writeSnapshotContents(e, t) {
      let a;
      if ("file" === t.kind) return void (await this.writeFile(e, t.content));
      let r = await this.findDirectory(e.slice(0, -1), !0, "PATH_CONFLICT");
      if (null === r) throw new d.N3("PATH_CONFLICT", "Missing parent");
      try {
        a = await r.getDirectoryHandle(e.at(-1), { create: !0 });
      } catch (e) {
        A(e, "PATH_CONFLICT");
      }
      await this.writeDirectorySnapshot(a, t.entries);
    }
    async isSameEntry(e, t) {
      return e.handle.isSameEntry
        ? e.handle.isSameEntry(t.handle)
        : !!t.handle.isSameEntry && t.handle.isSameEntry(e.handle);
    }
    async assertNoAliasedOverlap(e, t, a, r) {
      ("directory" === e.kind && (await this.assertHandleIsNotAncestor(e.handle, r)),
        a?.kind === "directory" && (await this.assertHandleIsNotAncestor(a.handle, t)));
    }
    async assertHandleIsNotAncestor(e, t) {
      for (let a = t.length - 1; a > 0; a -= 1) {
        let r = await this.findNode(t.slice(0, a), "PATH_CONFLICT");
        if (r?.kind === "directory" && (await this.directoryHandlesAreSame(e, r.handle)))
          throw new d.N3(
            "OVERLAPPING_PATHS",
            "Workspace destination cannot be inside or contain the source",
          );
      }
    }
    async directoryHandlesAreSame(e, t) {
      return e.isSameEntry ? e.isSameEntry(t) : !!t.isSameEntry && t.isSameEntry(e);
    }
    async writeFileHandle(e, t) {
      let a;
      try {
        ((a = await e.createWritable()), await a.write(t), await a.close());
      } catch (e) {
        try {
          await a?.abort?.();
        } catch {}
        throw e;
      }
    }
    async writeDirectorySnapshot(e, t) {
      for (let [a, r] of t) {
        let t;
        if ("file" === r.kind) {
          try {
            let t = await e.getFileHandle(a, { create: !0 });
            await this.writeFileHandle(t, r.content);
          } catch (e) {
            A(e, "PATH_CONFLICT");
          }
          continue;
        }
        try {
          t = await e.getDirectoryHandle(a, { create: !0 });
        } catch (e) {
          A(e, "PATH_CONFLICT");
        }
        await this.writeDirectorySnapshot(t, r.entries);
      }
    }
    async requireRemoveCapability(e) {
      let t = await this.findDirectory(e.slice(0, -1), !1, "TYPE_MISMATCH", !0);
      if (null === t) throw new d.N3("NOT_FOUND", "Workspace source was not found");
      if (!t.removeEntry) throw g("removeEntry()");
    }
    async removeNormalized(e, t) {
      let a = await this.findDirectory(e.slice(0, -1), !1, "TYPE_MISMATCH", !0);
      if (null !== a) {
        if (!a.removeEntry) throw g("removeEntry()");
        try {
          await a.removeEntry(e.at(-1), { recursive: t });
        } catch (e) {
          if (P(e, "NotFoundError")) return;
          A(e, "PATH_CONFLICT");
        }
      }
    }
    assertDisjoint(e, t) {
      if (C(e, t) || C(t, e))
        throw new d.N3(
          "OVERLAPPING_PATHS",
          "Workspace destination cannot be inside or contain the source",
        );
    }
  }
  var S = a(50578);
  async function _() {
    if ("server" === (0, i.F4)()) return new S.Q();
    let e = await (0, i.dy)();
    if (
      "object" != typeof e ||
      null === e ||
      "function" != typeof e.getDirectoryHandle ||
      "function" != typeof e.getFileHandle
    )
      throw Error("本地工作空间未授权，请重新选择文件夹");
    return new b(e);
  }
  function x(e) {
    return `${JSON.stringify(e, null, 2)}
`;
  }
  function E(e, t) {
    let a = Date.parse(e.createdAt) - Date.parse(t.createdAt);
    return 0 !== a ? a : e.id < t.id ? -1 : +(e.id > t.id);
  }
  var M = a(48624);
  let O = {
    getWorkspaceInfo: i.ee,
    chooseWorkspace: i.DT,
    requestWorkspacePermission: i.CQ,
    createStorage: _,
    createWorkspaceRepository: function (e, t) {
      async function a(e, t) {
        try {
          return await e();
        } catch (e) {
          throw (function (e, t) {
            if (e instanceof d.N3) return e;
            let a = new d.N3("TYPE_MISMATCH", t);
            return (Object.defineProperty(a, "cause", { configurable: !0, value: e }), a);
          })(e, t);
        }
      }
      async function r(t) {
        let a = await e.readText(t);
        if (null === a) return { status: "missing" };
        let r = (function (e) {
          try {
            let t = c.Co.safeParse(JSON.parse(e));
            return t.success ? t.data : null;
          } catch {
            return null;
          }
        })(a);
        return null === r
          ? { status: "invalid", text: a }
          : { status: "valid", text: a, manifest: r };
      }
      async function n(t, a) {
        await e.writeText((0, o.yW)(), t, { backup: a });
      }
      async function i() {
        let e = await r((0, o.yW)());
        if ("valid" === e.status)
          return { manifest: e.manifest, primary: e, backup: { status: "missing" } };
        let t = await r((0, o.RF)());
        return "valid" === t.status
          ? (await n(t.text, !1), { manifest: t.manifest, primary: e, backup: t })
          : { manifest: null, primary: e, backup: t };
      }
      async function s(t) {
        let a = await e.list(["projects"]),
          r = [];
        for (let n of a) {
          let a;
          if ("directory" !== n.kind || !c.Ev.safeParse(n.name).success) continue;
          let i = await e.readText((0, o.eI)(n.name));
          if (null === i) continue;
          try {
            a = JSON.parse(i);
          } catch {
            continue;
          }
          let s = c.mY.safeParse(a);
          if (!s.success || "active" !== s.data.status || s.data.id !== n.name) continue;
          let d = await e.readText((0, o.yS)(n.name));
          if (null === d) continue;
          let l = (function (e) {
            try {
              let t = JSON.parse(e);
              if (!Array.isArray(t)) return null;
              let a = [];
              for (let e of t) {
                let t = c.HG.safeParse(e);
                if (!t.success) return null;
                a.push(t.data);
              }
              if (new Set(a.map(({ id: e }) => e)).size !== a.length) return null;
              return a;
            } catch {
              return null;
            }
          })(d);
          if (null === l) continue;
          let u = s.data,
            f = new Set(l.map(({ id: e }) => e));
          !(
            f.size !== u.canvasIds.length ||
            !u.canvasIds.every((e) => f.has(e)) ||
            !f.has(u.activeCanvasId) ||
            ("standard" === u.kind && l.some((e) => e.file !== `${e.id}.tldr`))
          ) &&
            ("legacy-root" !== u.kind || (t && 1 === l.length && "canvas.tldr" === l[0].file)) &&
            r.push({ project: u, canvases: l });
        }
        r.sort((e, t) => E(e.project, t.project));
        let n = [],
          i = new Set(),
          s = !1;
        for (let e of r)
          ("legacy-root" !== e.project.kind || !s) &&
            (e.canvases.some(({ id: e }) => i.has(e)) ||
              (n.push(e.project),
              e.canvases.forEach(({ id: e }) => i.add(e)),
              (s ||= "legacy-root" === e.project.kind)));
        return n;
      }
      async function l() {
        return (await e.readText((0, o.GK)())) !== null;
      }
      async function u(a, r) {
        let n = t.createId("project"),
          i = t.createId("canvas"),
          s = c.HG.safeParse({
            schemaVersion: 1,
            id: i,
            name: "原有画布",
            file: "canvas.tldr",
            order: 0,
            createdAt: a,
            updatedAt: a,
          }),
          l = c.mY.safeParse({
            schemaVersion: 1,
            id: n,
            name: "原有项目",
            icon: "folder",
            canvasIds: [i],
            activeCanvasId: i,
            kind: "legacy-root",
            status: "active",
            createdAt: a,
            updatedAt: a,
          });
        if (
          !s.success ||
          !l.success ||
          r.some(({ id: e }) => e === l.data.id) ||
          r.some(({ canvasIds: e }) => e.includes(s.data.id))
        )
          throw new d.N3("TYPE_MISMATCH", "Generated legacy metadata failed validation");
        return (
          await e.writeText((0, o.yS)(l.data.id), x([s.data]), { backup: !1 }),
          await e.writeText((0, o.eI)(l.data.id), x(l.data), { backup: !1 }),
          l.data
        );
      }
      async function f(e, a) {
        let r = t.now(),
          i = (function (e, a, r) {
            for (let e of r) {
              let t = (function (e) {
                if (void 0 === e) return null;
                try {
                  let t = JSON.parse(e);
                  if (
                    "object" != typeof t ||
                    null === t ||
                    Array.isArray(t) ||
                    1 !== t.schemaVersion
                  )
                    return null;
                  let a = c.Co.safeParse({
                    schemaVersion: 1,
                    id: t.id,
                    name: t.name,
                    projectIds: [],
                    activeProjectId: null,
                    legacyProjectId: null,
                    createdAt: t.createdAt,
                    updatedAt: t.createdAt,
                  });
                  if (!a.success) return null;
                  let { id: r, name: n, createdAt: i } = a.data;
                  return { id: r, name: n, createdAt: i };
                } catch {
                  return null;
                }
              })(e);
              if (null !== t) return t;
            }
            let n = t.createId("workspace"),
              i = c.Co.safeParse({
                schemaVersion: 1,
                id: n,
                name: a ?? "恢复的工作区",
                projectIds: [],
                activeProjectId: null,
                legacyProjectId: null,
                createdAt: e,
                updatedAt: e,
              });
            if (!i.success)
              throw new d.N3("TYPE_MISMATCH", "Generated workspace identity failed validation");
            let { name: s, createdAt: o } = i.data;
            return { id: i.data.id, name: s, createdAt: o };
          })(r, e, a),
          o = await l(),
          f = await s(o);
        o && !f.some(({ kind: e }) => "legacy-root" === e) && (f = [...f, await u(r, f)].sort(E));
        let w = f.map(({ id: e }) => e),
          p = f.find(({ kind: e }) => "legacy-root" === e),
          h = c.Co.safeParse({
            schemaVersion: 1,
            id: i.id,
            name: i.name,
            projectIds: w,
            activeProjectId: w[0] ?? null,
            legacyProjectId: p?.id ?? null,
            createdAt: i.createdAt,
            updatedAt: r,
          });
        if (!h.success)
          throw new d.N3("TYPE_MISMATCH", "Rebuilt workspace manifest failed validation");
        return (await n(x(h.data), !1), h.data);
      }
      async function w(e) {
        let t = await i();
        return null !== t.manifest
          ? t.manifest
          : f(e, [
              "invalid" === t.primary.status ? t.primary.text : void 0,
              "invalid" === t.backup.status ? t.backup.text : void 0,
            ]);
      }
      async function p() {
        let e = await i();
        if (null !== e.manifest) return e.manifest;
        if ("missing" === e.primary.status && "missing" === e.backup.status)
          throw new d.N3("NOT_FOUND", "Workspace manifest was not found");
        return f(void 0, [
          "invalid" === e.primary.status ? e.primary.text : void 0,
          "invalid" === e.backup.status ? e.backup.text : void 0,
        ]);
      }
      async function h(e) {
        let t;
        try {
          t = c.Co.parse(e);
        } catch {
          throw new d.N3("TYPE_MISMATCH", "Workspace manifest failed validation");
        }
        let a = await r((0, o.yW)());
        await n(x(t), "valid" === a.status);
      }
      async function y() {
        let e = await r((0, o.yW)()),
          t = await r((0, o.RF)());
        return f(void 0, [
          "missing" === e.status ? void 0 : e.text,
          "missing" === t.status ? void 0 : t.text,
        ]);
      }
      return {
        bootstrap: (e) => a(() => w(e), "Unable to bootstrap workspace repository"),
        read: () => a(p, "Unable to read workspace repository"),
        save: (e) => a(() => h(e), "Unable to save workspace repository"),
        rebuild: () => a(y, "Unable to rebuild workspace repository"),
      };
    },
    createProjectRepository: function (e, t, a) {
      async function r(e, t) {
        try {
          return await e();
        } catch (e) {
          throw f(e, t);
        }
      }
      async function n(t) {
        let a = [];
        for (let r of (function (e) {
          let t = new Set(),
            a = [];
          for (let r of e) {
            let e = Array.from(r),
              n = e.join("\0");
            t.has(n) || (t.add(n), a.push(e));
          }
          return a;
        })(t))
          a.push({ path: r, content: await e.readText(r) });
        return a;
      }
      async function i(t) {
        let a = [];
        for (let r of [...t].reverse())
          try {
            null === r.content
              ? await e.remove(r.path, { recursive: !0 })
              : await e.writeText(r.path, r.content, { backup: !1 });
          } catch (e) {
            a.push(e);
          }
        if (a.length > 0)
          throw f(
            AggregateError(a, "One or more rollback writes failed"),
            "Unable to restore repository state",
          );
      }
      async function k(e, t, a, r) {
        let s = await n(e);
        try {
          return await t();
        } catch (t) {
          let e = [];
          if (void 0 !== a)
            try {
              await a();
            } catch (t) {
              e.push(t);
            }
          try {
            await i(s);
          } catch (t) {
            e.push(t);
          }
          if (void 0 !== r)
            try {
              await r();
            } catch (t) {
              e.push(t);
            }
          if (e.length > 0) {
            let a = t instanceof d.N3 ? t.code : "TYPE_MISMATCH",
              r = new d.N3(a, "Repository operation failed and could not be fully rolled back");
            throw (
              Object.defineProperty(r, "cause", {
                configurable: !0,
                value: AggregateError([t, ...e]),
              }),
              r
            );
          }
          throw t;
        }
      }
      async function C(t) {
        let a;
        try {
          a = c.Ev.parse(t);
        } catch {
          throw w("Project ID failed validation");
        }
        let r = await e.readText((0, o.eI)(a));
        if (null === r) throw new d.N3("NOT_FOUND", `Project was not found: ${a}`);
        let n = h(
          m(r, "Project manifest contains invalid JSON"),
          "Project manifest failed validation",
        );
        if (n.id !== a || "active" !== n.status)
          throw w("Project manifest does not match the active project entry");
        let i = await e.readText((0, o.yS)(a));
        if (null === i) throw new d.N3("NOT_FOUND", `Canvas index was not found for project: ${a}`);
        let s = (function (e) {
            let t = m(e, "Canvas index contains invalid JSON");
            if (!Array.isArray(t)) throw w("Canvas index must be an array");
            let a = t.map((e) => y(e, "Canvas index contains an invalid record"));
            if (new Set(a.map(({ id: e }) => e)).size !== a.length)
              throw w("Canvas index contains duplicate IDs");
            return a;
          })(i),
          l = new Set(s.map(({ id: e }) => e));
        if (l.size !== n.canvasIds.length || !n.canvasIds.every((e) => l.has(e)))
          throw w("Canvas index does not match the project manifest");
        if ("standard" === n.kind && s.some((e) => e.file !== `${e.id}.tldr`))
          throw w("Standard canvas file does not match its canvas ID");
        if ("legacy-root" === n.kind && (1 !== s.length || "canvas.tldr" !== s[0].file))
          throw w("Legacy project must map exactly one root canvas");
        return {
          project: n,
          canvases: [...s].sort((e, t) =>
            e.order !== t.order ? e.order - t.order : e.id < t.id ? -1 : +(e.id > t.id),
          ),
        };
      }
      async function P(e) {
        let t;
        try {
          t = c.Ev.parse(e);
        } catch {
          throw w("Project ID failed validation");
        }
        let a = await A(),
          r = a.projects.find(({ project: e }) => e.id === t);
        if (void 0 === r) throw new d.N3("NOT_FOUND", `Project was not found: ${t}`);
        return {
          workspaceManifest: a.workspaceManifest,
          project: r.project,
          canvases: r.canvases,
          allCanvasIds: a.canvasIds,
        };
      }
      function g(e, t) {
        let a;
        try {
          a = c.Nr.parse(t);
        } catch {
          throw w("Canvas ID failed validation");
        }
        let r = e.canvases.find(({ id: e }) => e === a);
        if (void 0 === r) throw new d.N3("NOT_FOUND", `Canvas was not found: ${a}`);
        return r;
      }
      async function A() {
        let e = await t.read(),
          a = [],
          r = new Set();
        for (let t of e.projectIds) {
          let n = await C(t),
            i = e.legacyProjectId === n.project.id;
          if (("legacy-root" === n.project.kind) !== i)
            throw w("Workspace legacy project designation is inconsistent");
          for (let e of (a.push(n), n.canvases)) {
            if (r.has(e.id)) throw w("Canvas IDs must be unique across the workspace");
            r.add(e.id);
          }
        }
        return { workspaceManifest: e, projects: a, canvasIds: r };
      }
      function b(e, t) {
        if (t.has(e)) throw new d.N3("PATH_CONFLICT", `Canvas ID already exists: ${e}`);
      }
      function S() {
        let e = c.Ev.safeParse(a.createId("project"));
        if (!e.success) throw w("Generated project ID failed validation");
        return e.data;
      }
      function _() {
        let e = c.Nr.safeParse(a.createId("canvas"));
        if (!e.success) throw w("Generated canvas ID failed validation");
        return e.data;
      }
      async function x(t, a) {
        if (a.projectIds.includes(t) || (await e.exists(T(t))) || (await e.exists(j(t))))
          throw new d.N3("PATH_CONFLICT", `Project ID already exists: ${t}`);
      }
      function E(e, t, a) {
        return v(
          { ...e, projectIds: [...e.projectIds, t], activeProjectId: t, updatedAt: a },
          "Updated workspace manifest failed validation",
        );
      }
      async function M(r) {
        let n = p(r, "Project name"),
          i = await A(),
          s = i.workspaceManifest,
          c = a.now(),
          d = S(),
          l = _();
        (await x(d, s), b(l, i.canvasIds));
        let f = y(
            {
              schemaVersion: 1,
              id: l,
              name: "未命名画布",
              file: `${l}.tldr`,
              order: 0,
              createdAt: c,
              updatedAt: c,
            },
            "Generated canvas record failed validation",
          ),
          w = h(
            {
              schemaVersion: 1,
              id: d,
              name: n,
              icon: "folder",
              canvasIds: [l],
              activeCanvasId: l,
              kind: "standard",
              status: "active",
              createdAt: c,
              updatedAt: c,
            },
            "Generated project manifest failed validation",
          ),
          v = E(s, d, c),
          m = (0, o.ny)(d, l),
          j = (0, o.yS)(d),
          I = (0, o.eI)(d);
        return k(
          [m, ...N(j), ...N(I), (0, o.yW)(), (0, o.RF)()],
          async () => (
            await e.writeText(m, "", { backup: !1 }),
            await e.writeText(j, u([f]), { backup: !0 }),
            await e.writeText(I, u(w), { backup: !0 }),
            await t.save(v),
            w
          ),
          void 0,
          () => e.remove(T(d), { recursive: !0 }),
        );
      }
      async function O() {
        return (await A()).projects.map(({ project: e }) => e);
      }
      async function F(e) {
        return (await P(e)).project;
      }
      async function H(e) {
        let r = await t.read(),
          n = await C(e);
        if (!r.projectIds.includes(n.project.id))
          throw new d.N3("NOT_FOUND", `Project was not found: ${e}`);
        if (("legacy-root" === n.project.kind) != (r.legacyProjectId === n.project.id))
          throw w("Workspace legacy project designation is inconsistent");
        if (r.activeProjectId === n.project.id) return n.project;
        let i = v(
          { ...r, activeProjectId: n.project.id, updatedAt: a.now() },
          "Workspace manifest after opening project failed validation",
        );
        return (await k([(0, o.yW)(), (0, o.RF)()], () => t.save(i)), n.project);
      }
      async function D(t, r) {
        let n = p(r, "Project name"),
          i = h(
            { ...(await P(t)).project, name: n, updatedAt: a.now() },
            "Renamed project manifest failed validation",
          ),
          s = (0, o.eI)(i.id);
        return (
          await k(N(s), async () => {
            await e.writeText(s, u(i), { backup: !0 });
          }),
          i
        );
      }
      async function U(t, r) {
        let n = (function (e) {
            if ("string" != typeof e) throw w("Project icon must be a string");
            let t = e.trim();
            if (0 === t.length || t.length > 64)
              throw w("Project icon must contain between 1 and 64 characters");
            return t;
          })(r),
          i = h(
            { ...(await P(t)).project, icon: n, updatedAt: a.now() },
            "Updated project manifest failed validation",
          ),
          s = (0, o.eI)(i.id);
        return (
          await k(N(s), async () => {
            await e.writeText(s, u(i), { backup: !0 });
          }),
          i
        );
      }
      async function W(r, n) {
        let i = p(n, "Project name"),
          s = await P(r),
          c = [];
        for (let t of s.canvases) {
          let a = await e.readText(I(s.project, t));
          if (null === a)
            throw new d.N3("NOT_FOUND", `Source canvas document was not found: ${t.id}`);
          c.push(a);
        }
        let l = a.now(),
          f = S();
        await x(f, s.workspaceManifest);
        let w = s.canvases.map(() => _());
        var v = s.allCanvasIds;
        let m = new Set();
        for (let e of w) {
          if (v.has(e) || m.has(e))
            throw new d.N3("PATH_CONFLICT", `Canvas ID already exists: ${e}`);
          m.add(e);
        }
        let j = s.canvases.map((e, t) => {
            let a = w[t];
            return y(
              { ...e, id: a, file: `${a}.tldr`, createdAt: l, updatedAt: l },
              "Duplicated canvas record failed validation",
            );
          }),
          C = s.canvases.findIndex(({ id: e }) => e === s.project.activeCanvasId),
          g = h(
            {
              ...s.project,
              id: f,
              name: i,
              canvasIds: j.map(({ id: e }) => e),
              activeCanvasId: j[C].id,
              kind: "standard",
              status: "active",
              createdAt: l,
              updatedAt: l,
            },
            "Duplicated project manifest failed validation",
          ),
          A = c.map((e, t) => ({ content: e, path: (0, o.ny)(g.id, j[t].id) })),
          b = E(s.workspaceManifest, g.id, l),
          M = (0, o.yS)(g.id),
          O = (0, o.eI)(g.id);
        return k(
          [...A.map(({ path: e }) => e), ...N(M), ...N(O), (0, o.yW)(), (0, o.RF)()],
          async () => {
            for (let t of A) await e.writeText(t.path, t.content, { backup: !1 });
            return (
              await e.writeText(M, u(j), { backup: !0 }),
              await e.writeText(O, u(g), { backup: !0 }),
              await t.save(b),
              g
            );
          },
          void 0,
          () => e.remove(T(g.id), { recursive: !0 }),
        );
      }
      async function Y(r) {
        let n = await P(r);
        if ("legacy-root" === n.project.kind)
          throw w("Legacy root projects cannot be moved to trash");
        let i = T(n.project.id),
          s = j(n.project.id);
        if (await e.exists(s))
          throw new d.N3("PATH_CONFLICT", `Trash destination already exists: ${n.project.id}`);
        let c = a.now(),
          l = h(
            { ...n.project, status: "trashed", updatedAt: c },
            "Trashed project manifest failed validation",
          ),
          f = n.workspaceManifest.projectIds.filter((e) => e !== n.project.id),
          p = v(
            {
              ...n.workspaceManifest,
              projectIds: f,
              activeProjectId:
                n.workspaceManifest.activeProjectId === n.project.id
                  ? (f[0] ?? null)
                  : n.workspaceManifest.activeProjectId,
              updatedAt: c,
            },
            "Workspace manifest after trash failed validation",
          ),
          y = (0, o.eI)(n.project.id),
          m = [...N(y), (0, o.yW)(), (0, o.RF)()];
        await k(
          m,
          async () => {
            (await e.writeText(y, u(l), { backup: !0 }), await e.move(i, s), await t.save(p));
          },
          async () => {
            let t = await e.exists(s),
              a = await e.exists(i);
            if (t) (await e.copy(s, i), await e.remove(s, { recursive: !0 }));
            else if (!a)
              throw new d.N3("NOT_FOUND", "Neither project nor trash path exists during rollback");
          },
        );
      }
      async function L(t, r) {
        let n = p(r, "Canvas name"),
          i = await P(t);
        if ("legacy-root" === i.project.kind)
          throw w("Legacy root projects cannot create additional canvases");
        let s = a.now(),
          c = _();
        b(c, i.allCanvasIds);
        let l = (0, o.ny)(i.project.id, c);
        if (await e.exists(l)) throw new d.N3("PATH_CONFLICT", `Canvas file already exists: ${c}`);
        let f = y(
            {
              schemaVersion: 1,
              id: c,
              name: n,
              file: `${c}.tldr`,
              order: i.canvases.reduce((e, t) => Math.max(e, t.order), -1) + 1,
              createdAt: s,
              updatedAt: s,
            },
            "Generated canvas record failed validation",
          ),
          v = [...i.canvases, f],
          m = h(
            {
              ...i.project,
              canvasIds: [...i.project.canvasIds, f.id],
              activeCanvasId: f.id,
              updatedAt: s,
            },
            "Project manifest after canvas creation failed validation",
          ),
          T = (0, o.yS)(m.id),
          j = (0, o.eI)(m.id);
        return (
          await k([l, ...N(T), ...N(j)], async () => {
            (await e.writeText(l, "", { backup: !1 }),
              await e.writeText(T, u(v), { backup: !0 }),
              await e.writeText(j, u(m), { backup: !0 }));
          }),
          f
        );
      }
      async function $(e) {
        return (await P(e)).canvases;
      }
      async function R(t, r, n) {
        let i = p(n, "Canvas name"),
          s = await P(t),
          c = g(s, r),
          d = a.now(),
          l = y({ ...c, name: i, updatedAt: d }, "Renamed canvas record failed validation"),
          f = s.canvases.map((e) => (e.id === l.id ? l : e)),
          w = h(
            { ...s.project, updatedAt: d },
            "Project manifest after canvas rename failed validation",
          ),
          v = (0, o.yS)(w.id),
          m = (0, o.eI)(w.id);
        return (
          await k([...N(v), ...N(m)], async () => {
            (await e.writeText(v, u(f), { backup: !0 }),
              await e.writeText(m, u(w), { backup: !0 }));
          }),
          l
        );
      }
      async function G(t, r, n) {
        let i = p(n, "Canvas name"),
          s = await P(t);
        if ("legacy-root" === s.project.kind)
          throw w("Legacy root projects cannot duplicate a canvas in place");
        let c = g(s, r),
          l = await e.readText(I(s.project, c));
        if (null === l)
          throw new d.N3("NOT_FOUND", `Source canvas document was not found: ${c.id}`);
        let f = a.now(),
          v = _();
        b(v, s.allCanvasIds);
        let m = (0, o.ny)(s.project.id, v);
        if (await e.exists(m)) throw new d.N3("PATH_CONFLICT", `Canvas file already exists: ${v}`);
        let T = y(
            {
              ...c,
              id: v,
              name: i,
              file: `${v}.tldr`,
              order: s.canvases.reduce((e, t) => Math.max(e, t.order), -1) + 1,
              createdAt: f,
              updatedAt: f,
            },
            "Duplicated canvas record failed validation",
          ),
          j = [...s.canvases, T],
          C = h(
            {
              ...s.project,
              canvasIds: [...s.project.canvasIds, T.id],
              activeCanvasId: T.id,
              updatedAt: f,
            },
            "Project manifest after canvas duplication failed validation",
          ),
          A = (0, o.yS)(C.id),
          S = (0, o.eI)(C.id);
        return (
          await k([m, ...N(A), ...N(S)], async () => {
            (await e.writeText(m, l, { backup: !1 }),
              await e.writeText(A, u(j), { backup: !0 }),
              await e.writeText(S, u(C), { backup: !0 }));
          }),
          T
        );
      }
      async function z(t, a) {
        let r = await P(t),
          n = g(r, a);
        return e.readText(I(r.project, n));
      }
      async function V(t, r, n) {
        if ("string" != typeof n) throw w("Canvas document must be text");
        let i = await P(t),
          c = g(i, r),
          d = a.now(),
          l = y({ ...c, updatedAt: d }, "Saved canvas record failed validation"),
          f = i.canvases.map((e) => (e.id === l.id ? l : e)),
          p = h(
            { ...i.project, updatedAt: d },
            "Project manifest after canvas save failed validation",
          ),
          v = Date.now(),
          m = I(p, l),
          T = (0, o.yS)(p.id),
          j = (0, o.eI)(p.id);
        (await k([m, ...N(T), ...N(j)], async () => {
          (await e.writeText(m, n, { backup: !1 }),
            await e.writeText(T, u(f), { backup: !0 }),
            await e.writeText(j, u(p), { backup: !0 }));
        }),
          (0, s.sx)({
            type: "performance_sample",
            metric: "save_duration",
            durationMs: Date.now() - v,
          }));
      }
      async function q(t, r) {
        let n = await P(t),
          i = g(n, r),
          s = h(
            { ...n.project, activeCanvasId: i.id, updatedAt: a.now() },
            "Project manifest after active canvas change failed validation",
          ),
          c = (0, o.eI)(s.id);
        await k(N(c), async () => {
          await e.writeText(c, u(s), { backup: !0 });
        });
      }
      function J(t, a) {
        var n;
        let i, s;
        return (
          (n = () => r(t, a)),
          (s = (i = (l.get(e) ?? Promise.resolve()).then(n)).then(
            () => void 0,
            () => void 0,
          )),
          l.set(e, s),
          s.then(() => {
            l.get(e) === s && l.delete(e);
          }),
          i
        );
      }
      return {
        createProject: (e) =>
          J(() => M(e), "Unable to create project").then(
            (e) => ((0, s.sx)({ type: "canvas_created", source: "workspace" }), e),
          ),
        listProjects: () => J(O, "Unable to list projects"),
        readProject: (e) => J(() => F(e), "Unable to read project"),
        openProject: (e) => J(() => H(e), "Unable to open project"),
        renameProject: (e, t) => J(() => D(e, t), "Unable to rename project"),
        setProjectIcon: (e, t) => J(() => U(e, t), "Unable to set project icon"),
        duplicateProject: (e, t) => J(() => W(e, t), "Unable to duplicate project"),
        trashProject: (e) => J(() => Y(e), "Unable to trash project"),
        createCanvas: (e, t) =>
          J(() => L(e, t), "Unable to create canvas").then(
            (e) => ((0, s.sx)({ type: "canvas_created", source: "workspace" }), e),
          ),
        listCanvases: (e) => J(() => $(e), "Unable to list canvases"),
        renameCanvas: (e, t, a) => J(() => R(e, t, a), "Unable to rename canvas"),
        duplicateCanvas: (e, t, a) => J(() => G(e, t, a), "Unable to duplicate canvas"),
        readCanvasDocument: (e, t) => J(() => z(e, t), "Unable to read canvas document"),
        writeCanvasDocument: (e, t, a) =>
          J(() => V(e, t, a), "Unable to write canvas document").catch((e) => {
            throw ((0, s.sx)({ type: "save_failed", errorCode: "write_failed" }), e);
          }),
        setActiveCanvas: (e, t) => J(() => q(e, t), "Unable to set active canvas"),
      };
    },
    now: function () {
      return new Date().toISOString();
    },
    createId: function (e) {
      return `${e}-${(0, M.i)()}`;
    },
  };
  function F(e) {
    let t = e instanceof Error ? e.message.trim() : "",
      a = e instanceof Error ? e.cause : void 0,
      r = a instanceof Error ? a.message.trim() : "";
    return "Workspace root was not found" === t
      ? "原工作空间文件夹已移动、改名或删除，请重新选择原来的工作空间文件夹。"
      : "Unable to bootstrap workspace repository" === t
        ? r && r !== t
          ? `工作空间初始化失败：${r}`
          : "工作空间目录无法读取，请重新授权或选择一个可写的文件夹。"
        : "Unable to create workspace storage" === t
          ? r && r !== t
            ? `无法访问工作空间目录：${r}`
            : "无法访问工作空间目录，请重新授权或选择一个可写的文件夹。"
          : t || "工作空间初始化失败";
  }
  function H(e) {
    return (
      (e instanceof DOMException && "AbortError" === e.name) ||
      (e instanceof Error && e.message.includes("取消"))
    );
  }
  function D(e) {
    return e.name?.trim() || "本地工作空间";
  }
  let U = (0, n.createContext)(null);
  function W({ children: e, controller: t, dependencies: a }) {
    let [i] = (0, n.useState)(() => {
        var e;
        let r, n, i, s, o, c, d, l, u, f, w, p, h, y, v, m, T, j, I;
        return (
          t ||
          ((e = { ...O, ...a }),
          (r = { status: "checking" }),
          (n = null),
          (i = null),
          (s = null),
          (o = Promise.resolve()),
          (c = null),
          (d = new Set()),
          (l = (e) => {
            ((r = e), d.forEach((e) => e()));
          }),
          (u = async (t) => {
            let a = await e.createStorage(),
              r = new Map(),
              n = e.createWorkspaceRepository(a, {
                now: e.now,
                createId: (t) => {
                  let a = r.get(t);
                  if (a) return a;
                  let n = e.createId(t);
                  return (r.set(t, n), n);
                },
              }),
              i = e.createProjectRepository(a, n, { now: e.now, createId: e.createId });
            return { info: t, storage: a, workspace: n, projects: i };
          }),
          (f = async (e, t = null, a = {}) => {
            let r = D(e),
              s = t;
            l({ status: "loading", name: r, ...("server" === e.mode ? { serverMode: !0 } : {}) });
            try {
              null === s && (s = await u({ ...e, name: r }));
              let t = await s.workspace.bootstrap(r),
                o = a.reconcileProjects ? await s.workspace.rebuild() : t;
              ((n = s),
                (i = null),
                l({ status: "ready", session: { ...n, manifest: o, assets: null } }));
            } catch (t) {
              if (t instanceof Error && "Workspace root was not found" === t.message.trim()) {
                ((n = null),
                  (i = null),
                  l({
                    status: "unselected",
                    supported: e.supported,
                    ...("server" === e.mode ? { serverMode: !0 } : {}),
                  }));
                return;
              }
              ((i = s),
                l({
                  status: "failed",
                  message: F(t),
                  canUseLegacy: !0,
                  ...("server" === e.source ? { canChooseFolder: !1 } : {}),
                  ...("server" === e.mode ? { serverMode: !0 } : {}),
                }));
            }
          }),
          (w = async (e, t = {}) => {
            "granted" === e.permission
              ? await f(e, null, t)
              : "prompt" === e.permission || "denied" === e.permission
                ? l({
                    status: "permission-required",
                    name: D(e),
                    ...("server" === e.mode ? { serverMode: !0 } : {}),
                  })
                : l({
                    status: "unselected",
                    supported: "unsupported" !== e.permission && e.supported,
                    ...("server" === e.mode ? { serverMode: !0 } : {}),
                  });
          }),
          (p = async () => {
            ((i = null), l({ status: "checking" }));
            try {
              let t = await e.getWorkspaceInfo();
              await w(t);
            } catch (e) {
              l({ status: "failed", message: F(e), canUseLegacy: !0 });
            }
          }),
          (h = () => {
            try {
              return e.chooseWorkspace().then(
                (e) => ({ status: "selected", info: e }),
                (e) => ({ status: "rejected", error: e }),
              );
            } catch (e) {
              return Promise.resolve({ status: "rejected", error: e });
            }
          }),
          (y = async (e) => {
            let t = r,
              a = i;
            i = null;
            try {
              let t = await (e ?? h());
              if ("rejected" === t.status) throw t.error;
              let a = t.info;
              await w(a);
            } catch (e) {
              if (H(e)) {
                ((i = a), l(t));
                return;
              }
              l({ status: "failed", message: F(e), canUseLegacy: !0 });
            }
          }),
          (v = async () => {
            if ("permission-required" !== r.status) return;
            let t = r;
            ((i = null),
              l({ status: "loading", name: t.name, ...(t.serverMode ? { serverMode: !0 } : {}) }));
            try {
              let t = await e.requestWorkspacePermission();
              await w(t, { reconcileProjects: !0 });
            } catch (e) {
              if (H(e)) return void l(t);
              l({ status: "failed", message: F(e), canUseLegacy: !0 });
            }
          }),
          (m = async () => {
            null !== i ? await f(i.info, i) : await p();
          }),
          (T = (e) => {
            let t = o.then(e);
            return ((o = t.catch(() => void 0)), t);
          }),
          (j = () => T(p)),
          {
            getState: () => r,
            subscribe: (e) => (d.add(e), () => d.delete(e)),
            start: () => (null === s && (s = j()), s),
            reload: j,
            chooseFolder: (I = () => {
              if (null !== c) return c;
              let e =
                "ready" === r.status || "unselected" === r.status || "failed" === r.status
                  ? h()
                  : void 0;
              return (c = T(() => y(e)).finally(() => {
                c = null;
              }));
            }),
            reauthorize: () => T(v),
            retry: () => T(m),
            switchFolder: I,
          })
        );
      }),
      s = (0, n.useSyncExternalStore)(i.subscribe, i.getState, i.getState);
    (0, n.useEffect)(() => {
      i.start();
    }, [i]);
    let o = (0, n.useMemo)(() => ({ ...i, state: s }), [i, s]);
    return (0, r.jsx)(U.Provider, { value: o, children: e });
  }
  function Y() {
    let e = (0, n.useContext)(U);
    if (null === e) throw Error("useWorkspace must be used within WorkspaceProvider");
    return e;
  }
};
export default factory;
