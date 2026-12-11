// Webpack 27855
const factory = (e, t, n) => {
  n.d(t, { JM: () => u, Kd: () => s, Wk: () => l, a$: () => a });
  var r = n(55503),
    i = n(68056);
  let o = (e, t) => {
      ((e.name = "$ZodError"),
        Object.defineProperty(e, "_zod", { value: e._zod, enumerable: !1 }),
        Object.defineProperty(e, "issues", { value: t, enumerable: !1 }),
        (e.message = JSON.stringify(t, i.k8, 2)),
        Object.defineProperty(e, "toString", { value: () => e.message, enumerable: !1 }));
    },
    a = (0, r.xI)("$ZodError", o),
    s = (0, r.xI)("$ZodError", o, { Parent: Error });
  function u(e, t = (e) => e.message) {
    let n = {},
      r = [];
    for (let i of e.issues)
      i.path.length > 0
        ? ((n[i.path[0]] = n[i.path[0]] || []), n[i.path[0]].push(t(i)))
        : r.push(t(i));
    return { formErrors: r, fieldErrors: n };
  }
  function l(e, t = (e) => e.message) {
    let n = { _errors: [] },
      r = (e, i = []) => {
        for (let o of e.issues)
          if ("invalid_union" === o.code && o.errors.length)
            o.errors.map((e) => r({ issues: e }, [...i, ...o.path]));
          else if ("invalid_key" === o.code) r({ issues: o.issues }, [...i, ...o.path]);
          else if ("invalid_element" === o.code) r({ issues: o.issues }, [...i, ...o.path]);
          else {
            let e = [...i, ...o.path];
            if (0 === e.length) n._errors.push(t(o));
            else {
              let r = n,
                i = 0;
              for (; i < e.length; ) {
                let n = e[i];
                (i === e.length - 1
                  ? ((r[n] = r[n] || { _errors: [] }), r[n]._errors.push(t(o)))
                  : (r[n] = r[n] || { _errors: [] }),
                  (r = r[n]),
                  i++);
              }
            }
          }
      };
    return (r(e), n);
  }
};
export default factory;
