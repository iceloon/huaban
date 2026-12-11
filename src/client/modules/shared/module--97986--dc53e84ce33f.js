// Webpack 97986
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { N: () => s, d: () => l });
  var r = n(81467),
    i = n(24167),
    o = n(59466);
  function s(e, t, n) {
    let s = {};
    if ("store" in t) {
      let n = e.schema.migrateStoreSnapshot(t);
      if ("success" !== n.type) throw Error("Failed to migrate store snapshot: " + n.reason);
      s.document = {
        schema: e.schema.serialize(),
        store: (0, i.J2)(n.value, (t, { typeName: n }) => e.scopedTypes.document.has(n)),
      };
    } else s = t;
    let l = (0, r.Pu)(e.get(r.O9)),
      d = a.get(e, o.e6).get();
    e.atomic(() => {
      (s.document && e.loadStoreSnapshot(s.document),
        l && e.update(r.O9, (e) => ({ ...e, ...l })),
        d && (0, o.Jr)(e, d),
        s.session && (0, o.Jr)(e, s.session, { forceOverwrite: n?.forceOverwriteSessionState }));
    });
  }
  let a = new i.l();
  function l(e) {
    let t = a.get(e, o.e6).get();
    if (!t) throw Error("Session state is not ready yet");
    return { document: e.getStoreSnapshot(), session: t };
  }
};
export default factory;
