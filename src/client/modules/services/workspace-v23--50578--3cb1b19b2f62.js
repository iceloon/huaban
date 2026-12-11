// Webpack 50578 · Contains API path literal(s); see index
const factory = (e, t, r) => {
  r.d(t, { Q: () => s });
  var a = r(88990);
  let n = { "x-asui-workspace-request": "1" };
  function i(e) {
    return "object" == typeof e && null !== e && !Array.isArray(e);
  }
  function o() {
    return new a.N3("TYPE_MISMATCH", "Invalid workspace server response");
  }
  class s {
    constructor(e = "/api/workspace-v23", t = globalThis.fetch.bind(globalThis)) {
      ((this.endpoint = e), (this.fetcher = t));
    }
    async readText(e) {
      let t = (0, a.Y_)(e),
        r = await this.requestJson({ action: "read-text", path: t });
      if (!("content" in r) || (null !== r.content && "string" != typeof r.content)) throw o();
      return r.content;
    }
    async writeText(e, t, r = {}) {
      let n = (0, a.Y_)(e);
      await this.requestAck({
        action: "write-text",
        path: n,
        content: t,
        ...(!0 === r.backup ? { backup: !0 } : {}),
      });
    }
    async readBlob(e) {
      let t = (0, a.Y_)(e),
        r = await this.fetcher(this.endpoint, {
          method: "POST",
          headers: { "content-type": "application/json", ...n },
          body: JSON.stringify({ action: "read-blob", path: t }),
        });
      return 204 === r.status ? null : (r.ok || (await this.throwResponseError(r)), r.blob());
    }
    async writeBlob(e, t) {
      let r = (0, a.Y_)(e),
        i = new FormData();
      (i.set("path", JSON.stringify(r)), i.set("file", t, r.at(-1)));
      let o = await this.fetcher(this.endpoint, { method: "POST", headers: n, body: i });
      (o.ok || (await this.throwResponseError(o)), await this.parseAck(o));
    }
    async exists(e) {
      let t = (0, a.Y_)(e, { allowRoot: !0 }),
        r = await this.requestJson({ action: "exists", path: t });
      if ("boolean" != typeof r.exists) throw o();
      return r.exists;
    }
    async list(e) {
      let t = (0, a.Y_)(e, { allowRoot: !0 }),
        r = await this.requestJson({ action: "list", path: t });
      if (!Array.isArray(r.entries)) throw o();
      return r.entries.map((e) => {
        if (!i(e) || "string" != typeof e.name || ("file" !== e.kind && "directory" !== e.kind))
          throw o();
        return { name: e.name, kind: e.kind };
      });
    }
    async copy(e, t) {
      let r = (0, a.Y_)(e),
        n = (0, a.Y_)(t);
      await this.requestAck({ action: "copy", from: r, to: n });
    }
    async move(e, t) {
      let r = (0, a.Y_)(e),
        n = (0, a.Y_)(t);
      await this.requestAck({ action: "move", from: r, to: n });
    }
    async remove(e, t = {}) {
      let r = (0, a.Y_)(e);
      await this.requestAck({
        action: "remove",
        path: r,
        ...(!0 === t.recursive ? { recursive: !0 } : {}),
      });
    }
    async requestAck(e) {
      let t = await this.fetchJson(e);
      await this.parseAck(t);
    }
    async requestJson(e) {
      let t = await this.fetchJson(e);
      return this.parseJson(t);
    }
    async fetchJson(e) {
      let t = await this.fetcher(this.endpoint, {
        method: "POST",
        headers: { "content-type": "application/json", ...n },
        body: JSON.stringify(e),
      });
      return (t.ok || (await this.throwResponseError(t)), t);
    }
    async parseAck(e) {
      if (!0 !== (await this.parseJson(e)).ok) throw o();
    }
    async parseJson(e) {
      let t;
      try {
        t = await e.json();
      } catch {
        throw o();
      }
      if (!i(t)) throw o();
      return t;
    }
    async throwResponseError(e) {
      var t, r;
      let n;
      try {
        n = await e.json();
      } catch {
        n = void 0;
      }
      let o =
          i(n) &&
          ("INVALID_PATH" === (t = n.code) ||
            "NOT_FOUND" === t ||
            "TYPE_MISMATCH" === t ||
            "PATH_CONFLICT" === t ||
            "OVERLAPPING_PATHS" === t ||
            "DIRECTORY_NOT_EMPTY" === t)
            ? n.code
            : 400 === (r = e.status)
              ? "INVALID_PATH"
              : 404 === r
                ? "NOT_FOUND"
                : "PATH_CONFLICT",
        s = i(n) && "string" == typeof n.error ? n.error : "Workspace server request failed";
      throw new a.N3(o, s);
    }
  }
};
export default factory;
