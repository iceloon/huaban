// Webpack 97144
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    $f: () => M,
    G2: () => x,
    I$: () => C,
    Im: () => j,
    Qv: () => l,
    Sd: () => y,
    Z1: () => T,
    _G: () => c,
    _e: () => p,
    bh: () => v,
    eB: () => d,
    eT: () => m,
    ec: () => A,
    hy: () => E,
    iz: () => P,
    pC: () => S,
    yY: () => w,
    y_: () => O,
  });
  var r = n(8242),
    i = n(4669),
    o = n(76865);
  let s = (e, t) => !e.selection.empty && (t && t(e.tr.deleteSelection().scrollIntoView()), !0);
  function a(e, t) {
    let { $cursor: n } = e.selection;
    return n && (t ? t.endOfTextblock("backward", e) : !(n.parentOffset > 0)) ? n : null;
  }
  let l = (e, t, n) => {
      let s = a(e, n);
      if (!s) return !1;
      let l = f(s);
      if (!l) {
        let n = s.blockRange(),
          i = n && (0, r.jP)(n);
        return null != i && (t && t(e.tr.lift(n, i).scrollIntoView()), !0);
      }
      let d = l.nodeBefore;
      if (_(e, l, t, -1)) return !0;
      if (0 == s.parent.content.size && (h(d, "end") || o.nh.isSelectable(d)))
        for (let n = s.depth; ; n--) {
          let a = (0, r.$L)(e.doc, s.before(n), s.after(n), i.Ji.empty);
          if (a && a.slice.size < a.to - a.from) {
            if (t) {
              let n = e.tr.step(a);
              (n.setSelection(
                h(d, "end")
                  ? o.LN.findFrom(n.doc.resolve(n.mapping.map(l.pos, -1)), -1)
                  : o.nh.create(n.doc, l.pos - d.nodeSize),
              ),
                t(n.scrollIntoView()));
            }
            return !0;
          }
          if (1 == n || s.node(n - 1).childCount > 1) break;
        }
      return (
        !!d.isAtom &&
        l.depth == s.depth - 1 &&
        (t && t(e.tr.delete(l.pos - d.nodeSize, l.pos).scrollIntoView()), !0)
      );
    },
    d = (e, t, n) => {
      let r = a(e, n);
      if (!r) return !1;
      let i = f(r);
      return !!i && u(e, i, t);
    },
    c = (e, t, n) => {
      let r = g(e, n);
      if (!r) return !1;
      let i = b(r);
      return !!i && u(e, i, t);
    };
  function u(e, t, n) {
    let s = t.nodeBefore,
      a = t.pos - 1;
    for (; !s.isTextblock; a--) {
      if (s.type.spec.isolating) return !1;
      let e = s.lastChild;
      if (!e) return !1;
      s = e;
    }
    let l = t.nodeAfter,
      d = t.pos + 1;
    for (; !l.isTextblock; d++) {
      if (l.type.spec.isolating) return !1;
      let e = l.firstChild;
      if (!e) return !1;
      l = e;
    }
    let c = (0, r.$L)(e.doc, a, d, i.Ji.empty);
    if (!c || c.from != a || (c instanceof r.Ln && c.slice.size >= d - a)) return !1;
    if (n) {
      let t = e.tr.step(c);
      (t.setSelection(o.U3.create(t.doc, a)), n(t.scrollIntoView()));
    }
    return !0;
  }
  function h(e, t, n = !1) {
    for (let r = e; r; r = "start" == t ? r.firstChild : r.lastChild) {
      if (r.isTextblock) return !0;
      if (n && 1 != r.childCount) break;
    }
    return !1;
  }
  let p = (e, t, n) => {
    let { $head: r, empty: i } = e.selection,
      s = r;
    if (!i) return !1;
    if (r.parent.isTextblock) {
      if (n ? !n.endOfTextblock("backward", e) : r.parentOffset > 0) return !1;
      s = f(r);
    }
    let a = s && s.nodeBefore;
    return (
      !!a &&
      !!o.nh.isSelectable(a) &&
      (t && t(e.tr.setSelection(o.nh.create(e.doc, s.pos - a.nodeSize)).scrollIntoView()), !0)
    );
  };
  function f(e) {
    if (!e.parent.type.spec.isolating)
      for (let t = e.depth - 1; t >= 0; t--) {
        if (e.index(t) > 0) return e.doc.resolve(e.before(t + 1));
        if (e.node(t).type.spec.isolating) break;
      }
    return null;
  }
  function g(e, t) {
    let { $cursor: n } = e.selection;
    return n && (t ? t.endOfTextblock("forward", e) : !(n.parentOffset < n.parent.content.size))
      ? n
      : null;
  }
  let m = (e, t, n) => {
      let s = g(e, n);
      if (!s) return !1;
      let a = b(s);
      if (!a) return !1;
      let l = a.nodeAfter;
      if (_(e, a, t, 1)) return !0;
      if (0 == s.parent.content.size && (h(l, "start") || o.nh.isSelectable(l))) {
        let n = (0, r.$L)(e.doc, s.before(), s.after(), i.Ji.empty);
        if (n && n.slice.size < n.to - n.from) {
          if (t) {
            let r = e.tr.step(n);
            (r.setSelection(
              h(l, "start")
                ? o.LN.findFrom(r.doc.resolve(r.mapping.map(a.pos)), 1)
                : o.nh.create(r.doc, r.mapping.map(a.pos)),
            ),
              t(r.scrollIntoView()));
          }
          return !0;
        }
      }
      return (
        !!l.isAtom &&
        a.depth == s.depth - 1 &&
        (t && t(e.tr.delete(a.pos, a.pos + l.nodeSize).scrollIntoView()), !0)
      );
    },
    y = (e, t, n) => {
      let { $head: r, empty: i } = e.selection,
        s = r;
      if (!i) return !1;
      if (r.parent.isTextblock) {
        if (n ? !n.endOfTextblock("forward", e) : r.parentOffset < r.parent.content.size) return !1;
        s = b(r);
      }
      let a = s && s.nodeAfter;
      return (
        !!a &&
        !!o.nh.isSelectable(a) &&
        (t && t(e.tr.setSelection(o.nh.create(e.doc, s.pos)).scrollIntoView()), !0)
      );
    };
  function b(e) {
    if (!e.parent.type.spec.isolating)
      for (let t = e.depth - 1; t >= 0; t--) {
        let n = e.node(t);
        if (e.index(t) + 1 < n.childCount) return e.doc.resolve(e.after(t + 1));
        if (n.type.spec.isolating) break;
      }
    return null;
  }
  let x = (e, t) => {
      let n = e.selection,
        i = n instanceof o.nh,
        s;
      if (i) {
        if (n.node.isTextblock || !(0, r.n9)(e.doc, n.from)) return !1;
        s = n.from;
      } else if (null == (s = (0, r.N0)(e.doc, n.from, -1))) return !1;
      if (t) {
        let n = e.tr.join(s);
        (i && n.setSelection(o.nh.create(n.doc, s - e.doc.resolve(s).nodeBefore.nodeSize)),
          t(n.scrollIntoView()));
      }
      return !0;
    },
    v = (e, t) => {
      let n = e.selection,
        i;
      if (n instanceof o.nh) {
        if (n.node.isTextblock || !(0, r.n9)(e.doc, n.to)) return !1;
        i = n.to;
      } else if (null == (i = (0, r.N0)(e.doc, n.to, 1))) return !1;
      return (t && t(e.tr.join(i).scrollIntoView()), !0);
    },
    w = (e, t) => {
      let { $from: n, $to: i } = e.selection,
        o = n.blockRange(i),
        s = o && (0, r.jP)(o);
      return null != s && (t && t(e.tr.lift(o, s).scrollIntoView()), !0);
    },
    S = (e, t) => {
      let { $head: n, $anchor: r } = e.selection;
      return (
        !!n.parent.type.spec.code &&
        !!n.sameParent(r) &&
        (t && t(e.tr.insertText("\n").scrollIntoView()), !0)
      );
    };
  function k(e) {
    for (let t = 0; t < e.edgeCount; t++) {
      let { type: n } = e.edge(t);
      if (n.isTextblock && !n.hasRequiredAttrs()) return n;
    }
    return null;
  }
  let C = (e, t) => {
      let { $head: n, $anchor: r } = e.selection;
      if (!n.parent.type.spec.code || !n.sameParent(r)) return !1;
      let i = n.node(-1),
        s = n.indexAfter(-1),
        a = k(i.contentMatchAt(s));
      if (!a || !i.canReplaceWith(s, s, a)) return !1;
      if (t) {
        let r = n.after(),
          i = e.tr.replaceWith(r, r, a.createAndFill());
        (i.setSelection(o.LN.near(i.doc.resolve(r), 1)), t(i.scrollIntoView()));
      }
      return !0;
    },
    T = (e, t) => {
      let n = e.selection,
        { $from: r, $to: i } = n;
      if (n instanceof o.i5 || r.parent.inlineContent || i.parent.inlineContent) return !1;
      let s = k(i.parent.contentMatchAt(i.indexAfter()));
      if (!s || !s.isTextblock) return !1;
      if (t) {
        let n = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos,
          a = e.tr.insert(n, s.createAndFill());
        (a.setSelection(o.U3.create(a.doc, n + 1)), t(a.scrollIntoView()));
      }
      return !0;
    },
    P = (e, t) => {
      let { $cursor: n } = e.selection;
      if (!n || n.parent.content.size) return !1;
      if (n.depth > 1 && n.after() != n.end(-1)) {
        let i = n.before();
        if ((0, r.zy)(e.doc, i)) return (t && t(e.tr.split(i).scrollIntoView()), !0);
      }
      let i = n.blockRange(),
        o = i && (0, r.jP)(i);
      return null != o && (t && t(e.tr.lift(i, o).scrollIntoView()), !0);
    },
    E = (e, t) => {
      let { $from: n, to: r } = e.selection,
        i,
        s = n.sharedDepth(r);
      return 0 != s && ((i = n.before(s)), t && t(e.tr.setSelection(o.nh.create(e.doc, i))), !0);
    };
  function _(e, t, n, s) {
    let a,
      l,
      d,
      c = t.nodeBefore,
      u = t.nodeAfter,
      p,
      f,
      g = c.type.spec.isolating || u.type.spec.isolating;
    if (
      !g &&
      ((a = t.nodeBefore),
      (l = t.nodeAfter),
      (d = t.index()),
      a &&
        l &&
        a.type.compatibleContent(l.type) &&
        (!a.content.size && t.parent.canReplace(d - 1, d)
          ? (n && n(e.tr.delete(t.pos - a.nodeSize, t.pos).scrollIntoView()), !0)
          : !!t.parent.canReplace(d, d + 1) &&
            !!(l.isTextblock || (0, r.n9)(e.doc, t.pos)) &&
            (n && n(e.tr.join(t.pos).scrollIntoView()), !0)))
    )
      return !0;
    let m = !g && t.parent.canReplace(t.index(), t.index() + 1);
    if (
      m &&
      (p = (f = c.contentMatchAt(c.childCount)).findWrapping(u.type)) &&
      f.matchType(p[0] || u.type).validEnd
    ) {
      if (n) {
        let o = t.pos + u.nodeSize,
          s = i.FK.empty;
        for (let e = p.length - 1; e >= 0; e--) s = i.FK.from(p[e].create(null, s));
        s = i.FK.from(c.copy(s));
        let a = e.tr.step(new r.Wg(t.pos - 1, o, t.pos, o, new i.Ji(s, 1, 0), p.length, !0)),
          l = a.doc.resolve(o + 2 * p.length);
        (l.nodeAfter && l.nodeAfter.type == c.type && (0, r.n9)(a.doc, l.pos) && a.join(l.pos),
          n(a.scrollIntoView()));
      }
      return !0;
    }
    let y = u.type.spec.isolating || (s > 0 && g) ? null : o.LN.findFrom(t, 1),
      b = y && y.$from.blockRange(y.$to),
      x = b && (0, r.jP)(b);
    if (null != x && x >= t.depth) return (n && n(e.tr.lift(b, x).scrollIntoView()), !0);
    if (m && h(u, "start", !0) && h(c, "end")) {
      let o = c,
        s = [];
      for (; s.push(o), !o.isTextblock; ) o = o.lastChild;
      let a = u,
        l = 1;
      for (; !a.isTextblock; a = a.firstChild) l++;
      if (o.canReplace(o.childCount, o.childCount, a.content)) {
        if (n) {
          let o = i.FK.empty;
          for (let e = s.length - 1; e >= 0; e--) o = i.FK.from(s[e].copy(o));
          n(
            e.tr
              .step(
                new r.Wg(
                  t.pos - s.length,
                  t.pos + u.nodeSize,
                  t.pos + l,
                  t.pos + u.nodeSize - l,
                  new i.Ji(o, s.length, 0),
                  0,
                  !0,
                ),
              )
              .scrollIntoView(),
          );
        }
        return !0;
      }
    }
    return !1;
  }
  function I(e) {
    return function (t, n) {
      let r = t.selection,
        i = e < 0 ? r.$from : r.$to,
        s = i.depth;
      for (; i.node(s).isInline; ) {
        if (!s) return !1;
        s--;
      }
      return (
        !!i.node(s).isTextblock &&
        (n && n(t.tr.setSelection(o.U3.create(t.doc, e < 0 ? i.start(s) : i.end(s)))), !0)
      );
    };
  }
  let M = I(-1),
    A = I(1);
  function j(e, t = null) {
    return function (n, i) {
      let { $from: o, $to: s } = n.selection,
        a = o.blockRange(s),
        l = a && (0, r.oM)(a, e, t);
      return !!l && (i && i(n.tr.wrap(a, l).scrollIntoView()), !0);
    };
  }
  function O(e, t = null) {
    return function (n, r) {
      let i = !1;
      for (let r = 0; r < n.selection.ranges.length && !i; r++) {
        let {
          $from: { pos: o },
          $to: { pos: s },
        } = n.selection.ranges[r];
        n.doc.nodesBetween(o, s, (r, o) => {
          if (i) return !1;
          if (!(!r.isTextblock || r.hasMarkup(e, t)))
            if (r.type == e) i = !0;
            else {
              let t = n.doc.resolve(o),
                r = t.index();
              i = t.parent.canReplaceWith(r, r + 1, e);
            }
        });
      }
      if (!i) return !1;
      if (r) {
        let i = n.tr;
        for (let r = 0; r < n.selection.ranges.length; r++) {
          let {
            $from: { pos: o },
            $to: { pos: s },
          } = n.selection.ranges[r];
          i.setBlockType(o, s, e, t);
        }
        r(i.scrollIntoView());
      }
      return !0;
    };
  }
  function z(...e) {
    return function (t, n, r) {
      for (let i = 0; i < e.length; i++) if (e[i](t, n, r)) return !0;
      return !1;
    };
  }
  let L = z(s, l, p),
    D = z(s, m, y),
    $ = {
      Enter: z(S, T, P, (e, t) => {
        if (e.selection instanceof o.nh && e.selection.node.isBlock) {
          let { $from: n } = e.selection;
          return (
            !!n.parentOffset &&
            !!(0, r.zy)(e.doc, n.pos) &&
            (t && t(e.tr.split(n.pos).scrollIntoView()), !0)
          );
        }
        if (!e.selection.$from.depth) return !1;
        let n = e.tr;
        !e.selection.empty &&
          (e.selection instanceof o.U3 || e.selection instanceof o.i5) &&
          n.deleteSelection();
        let { $from: i } = n.selection,
          s = n.steps.length,
          a = [],
          l,
          d,
          c = !1,
          u = !1;
        for (let e = i.depth; ; e--) {
          if (i.node(e).isBlock) {
            let t;
            ((c = i.end(e) == i.pos + (i.depth - e)),
              (u = i.start(e) == i.pos - (i.depth - e)),
              (d = k(i.node(e - 1).contentMatchAt(i.indexAfter(e - 1)))));
            (a.unshift(t || (c && d ? { type: d } : null)), (l = e));
            break;
          }
          if (1 == e) return !1;
          a.unshift(null);
        }
        let h = i.pos,
          p = (0, r.zy)(n.doc, h, a.length, a);
        if ((p || ((a[0] = d ? { type: d } : null), (p = (0, r.zy)(n.doc, h, a.length, a))), !p))
          return !1;
        if ((n.split(h, a.length, a), !c && u && i.node(l).type != d)) {
          let e = n.mapping.slice(s),
            t = e.map(i.before(l)),
            r = n.doc.resolve(t);
          d &&
            i.node(l - 1).canReplaceWith(r.index(), r.index() + 1, d) &&
            n.setNodeMarkup(e.map(i.before(l)), d);
        }
        return (t && t(n.scrollIntoView()), !0);
      }),
      "Mod-Enter": C,
      Backspace: L,
      "Mod-Backspace": L,
      "Shift-Backspace": L,
      Delete: D,
      "Mod-Delete": D,
      "Mod-a": (e, t) => (t && t(e.tr.setSelection(new o.i5(e.doc))), !0),
    },
    F = {
      "Ctrl-h": $.Backspace,
      "Alt-Backspace": $["Mod-Backspace"],
      "Ctrl-d": $.Delete,
      "Ctrl-Alt-Backspace": $["Mod-Delete"],
      "Alt-Delete": $["Mod-Delete"],
      "Alt-d": $["Mod-Delete"],
      "Ctrl-a": M,
      "Ctrl-e": A,
    };
  for (let e in $) F[e] = $[e];
  "u" > typeof navigator
    ? /Mac|iP(hone|[oa]d)/.test(navigator.platform)
    : "u" > typeof os && os.platform && os.platform();
};
export default factory;
