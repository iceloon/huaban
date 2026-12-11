// Webpack 42080
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { $B: () => a, Sd: () => o, T2: () => s });
  var r = n(8242),
    i = n(4669);
  function o(e, t = null) {
    return function (n, o) {
      let { $from: s, $to: a } = n.selection,
        l = s.blockRange(a);
      if (!l) return !1;
      let d = o ? n.tr : null;
      return (
        !!(function (e, t, n, o = null) {
          let s = !1,
            a = t,
            l = t.$from.doc;
          if (
            t.depth >= 2 &&
            t.$from.node(t.depth - 1).type.compatibleContent(n) &&
            0 == t.startIndex
          ) {
            if (0 == t.$from.index(t.depth - 1)) return !1;
            let e = l.resolve(t.start - 2);
            ((a = new i.u$(e, e, t.depth)),
              t.endIndex < t.parent.childCount &&
                (t = new i.u$(t.$from, l.resolve(t.$to.end(t.depth)), t.depth)),
              (s = !0));
          }
          let d = (0, r.oM)(a, n, o, t);
          return (
            !!d &&
            (e &&
              (function (e, t, n, o, s) {
                let a = i.FK.empty;
                for (let e = n.length - 1; e >= 0; e--)
                  a = i.FK.from(n[e].type.create(n[e].attrs, a));
                e.step(
                  new r.Wg(
                    t.start - 2 * !!o,
                    t.end,
                    t.start,
                    t.end,
                    new i.Ji(a, 0, 0),
                    n.length,
                    !0,
                  ),
                );
                let l = 0;
                for (let e = 0; e < n.length; e++) n[e].type == s && (l = e + 1);
                let d = n.length - l,
                  c = t.start + n.length - 2 * !!o,
                  u = t.parent;
                for (let n = t.startIndex, i = t.endIndex, o = !0; n < i; n++, o = !1)
                  (!o && (0, r.zy)(e.doc, c, d) && (e.split(c, d), (c += 2 * d)),
                    (c += u.child(n).nodeSize));
              })(e, t, d, s, n),
            !0)
          );
        })(d, l, e, t) && (o && o(d.scrollIntoView()), !0)
      );
    };
  }
  function s(e) {
    return function (t, n) {
      let { $from: o, $to: s } = t.selection,
        a = o.blockRange(s, (t) => t.childCount > 0 && t.firstChild.type == e);
      return (
        !!a &&
        (!n ||
          (o.node(a.depth - 1).type == e
            ? (function (e, t, n, o) {
                let s = e.tr,
                  a = o.end,
                  l = o.$to.end(o.depth);
                a < l &&
                  (s.step(
                    new r.Wg(
                      a - 1,
                      l,
                      a,
                      l,
                      new i.Ji(i.FK.from(n.create(null, o.parent.copy())), 1, 0),
                      1,
                      !0,
                    ),
                  ),
                  (o = new i.u$(s.doc.resolve(o.$from.pos), s.doc.resolve(l), o.depth)));
                let d = (0, r.jP)(o);
                if (null == d) return !1;
                s.lift(o, d);
                let c = s.doc.resolve(s.mapping.map(a, -1) - 1);
                return (
                  (0, r.n9)(s.doc, c.pos) && c.nodeBefore.type == c.nodeAfter.type && s.join(c.pos),
                  t(s.scrollIntoView()),
                  !0
                );
              })(t, n, e, a)
            : (function (e, t, n) {
                let o = e.tr,
                  s = n.parent;
                for (let e = n.end, t = n.endIndex - 1, r = n.startIndex; t > r; t--)
                  ((e -= s.child(t).nodeSize), o.delete(e - 1, e + 1));
                let a = o.doc.resolve(n.start),
                  l = a.nodeAfter;
                if (o.mapping.map(n.end) != n.start + a.nodeAfter.nodeSize) return !1;
                let d = 0 == n.startIndex,
                  c = n.endIndex == s.childCount,
                  u = a.node(-1),
                  h = a.index(-1);
                if (!u.canReplace(h + +!d, h + 1, l.content.append(c ? i.FK.empty : i.FK.from(s))))
                  return !1;
                let p = a.pos,
                  f = p + l.nodeSize;
                return (
                  o.step(
                    new r.Wg(
                      p - !!d,
                      f + +!!c,
                      p + 1,
                      f - 1,
                      new i.Ji(
                        (d ? i.FK.empty : i.FK.from(s.copy(i.FK.empty))).append(
                          c ? i.FK.empty : i.FK.from(s.copy(i.FK.empty)),
                        ),
                        +!d,
                        +!c,
                      ),
                      +!d,
                    ),
                  ),
                  t(o.scrollIntoView()),
                  !0
                );
              })(t, n, a)))
      );
    };
  }
  function a(e) {
    return function (t, n) {
      let { $from: o, $to: s } = t.selection,
        a = o.blockRange(s, (t) => t.childCount > 0 && t.firstChild.type == e);
      if (!a) return !1;
      let l = a.startIndex;
      if (0 == l) return !1;
      let d = a.parent,
        c = d.child(l - 1);
      if (c.type != e) return !1;
      if (n) {
        let o = c.lastChild && c.lastChild.type == d.type,
          s = i.FK.from(o ? e.create() : null),
          l = new i.Ji(i.FK.from(e.create(null, i.FK.from(d.type.create(null, s)))), o ? 3 : 1, 0),
          u = a.start,
          h = a.end;
        n(t.tr.step(new r.Wg(u - (o ? 3 : 1), h, u, h, l, 1, !0)).scrollIntoView());
      }
      return !0;
    };
  }
};
export default factory;
