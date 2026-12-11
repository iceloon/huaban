// Webpack 24134
const factory = (e, t, a) => {
  a.d(t, { O: () => m });
  var i = a(56002),
    n = a(38731),
    r = a(80998),
    s = a(88990);
  let o = i.w$(),
    l = n.Ik({ fileSavedAt: o.nullable(), draftChangedAt: o.nullable(), dirty: n.zM() }).strict();
  function c(e, t) {
    if (e instanceof s.N3) return e;
    let a = new s.N3("TYPE_MISMATCH", t);
    return (Object.defineProperty(a, "cause", { configurable: !0, value: e }), a);
  }
  function d(e, t, a) {
    let i = e.safeParse(t);
    if (!i.success) throw new s.N3("TYPE_MISMATCH", `${a} failed validation`);
    return i.data;
  }
  function m(
    e,
    t = (function () {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })(),
    a = { now: () => new Date().toISOString() },
  ) {
    let i = d(r.WU, e, "Workspace ID");
    function n(e, t) {
      let a, n, s;
      return (
        (a = d(r.WU, i, "Workspace ID")),
        (n = d(r.Ev, e, "Project ID")),
        (s = d(r.Nr, t, "Canvas ID")),
        `asui-workspace-v23:${a}:${n}:${s}`
      );
    }
    function p(e, a) {
      let i,
        r,
        s = n(e, a);
      if (null === t) return null;
      try {
        i = t.getItem(s);
      } catch (e) {
        throw c(e, "Unable to read canvas recovery metadata");
      }
      if (null === i) return null;
      try {
        r = JSON.parse(i);
      } catch {
        r = null;
      }
      let o = l.safeParse(r);
      if (o.success) return o.data;
      try {
        t.removeItem(s);
      } catch {}
      return null;
    }
    function u(e, a, i) {
      let r = n(e, a),
        o = l.safeParse(i);
      if (!o.success) throw new s.N3("TYPE_MISMATCH", "Canvas recovery metadata failed validation");
      if (null !== t)
        try {
          t.setItem(
            r,
            JSON.stringify({
              fileSavedAt: o.data.fileSavedAt,
              draftChangedAt: o.data.draftChangedAt,
              dirty: o.data.dirty,
            }),
          );
        } catch (e) {
          throw c(e, "Unable to write canvas recovery metadata");
        }
    }
    function h() {
      let e = o.safeParse(a.now());
      if (!e.success) throw new s.N3("TYPE_MISMATCH", "Recovery timestamp failed validation");
      return e.data;
    }
    return {
      read: p,
      write: u,
      markDraftChanged: function (e, t) {
        let a = p(e, t),
          i = {
            fileSavedAt: a?.fileSavedAt ?? null,
            draftChangedAt: (function (e) {
              let t,
                a = h();
              if (null === e) return a;
              let i = Date.parse(e),
                n = Date.parse(a);
              if (!Number.isFinite(i) || !Number.isFinite(n))
                throw new s.N3("TYPE_MISMATCH", "Recovery timestamp could not be compared");
              if (n > i) return a;
              try {
                t = new Date(i + 1).toISOString();
              } catch {
                throw new s.N3(
                  "TYPE_MISMATCH",
                  "Draft recovery timestamp could not be incremented",
                );
              }
              let r = o.safeParse(t);
              if (!r.success)
                throw new s.N3(
                  "TYPE_MISMATCH",
                  "Draft recovery timestamp exceeded the supported range",
                );
              return r.data;
            })(a?.draftChangedAt ?? null),
            dirty: !0,
          };
        return (u(e, t, i), i);
      },
      markFileSaved: function (e, t, a) {
        let i = o.nullable().safeParse(a);
        if (!i.success) throw new s.N3("TYPE_MISMATCH", "Saved draft timestamp failed validation");
        let n = p(e, t),
          r = n?.draftChangedAt ?? null,
          l = { fileSavedAt: h(), draftChangedAt: r, dirty: r !== i.data };
        return (u(e, t, l), l);
      },
      clear: function (e, a) {
        let i = n(e, a);
        if (null !== t)
          try {
            t.removeItem(i);
          } catch (e) {
            throw c(e, "Unable to clear canvas recovery metadata");
          }
      },
    };
  }
};
export default factory;
