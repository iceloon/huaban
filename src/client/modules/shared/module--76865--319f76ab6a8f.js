// Webpack 76865
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    $t: () => k,
    LN: () => s,
    U3: () => c,
    hs: () => E,
    i5: () => f,
    k_: () => C,
    nh: () => h,
  });
  var r = n(4669),
    i = n(8242);
  let o = Object.create(null);
  class s {
    constructor(e, t, n) {
      ((this.$anchor = e), (this.$head = t), (this.ranges = n || [new a(e.min(t), e.max(t))]));
    }
    get anchor() {
      return this.$anchor.pos;
    }
    get head() {
      return this.$head.pos;
    }
    get from() {
      return this.$from.pos;
    }
    get to() {
      return this.$to.pos;
    }
    get $from() {
      return this.ranges[0].$from;
    }
    get $to() {
      return this.ranges[0].$to;
    }
    get empty() {
      let e = this.ranges;
      for (let t = 0; t < e.length; t++) if (e[t].$from.pos != e[t].$to.pos) return !1;
      return !0;
    }
    content() {
      return this.$from.doc.slice(this.from, this.to, !0);
    }
    replace(e, t = r.Ji.empty) {
      let n = t.content.lastChild,
        i = null;
      for (let e = 0; e < t.openEnd; e++) ((i = n), (n = n.lastChild));
      let o = e.steps.length,
        s = this.ranges;
      for (let a = 0; a < s.length; a++) {
        let { $from: l, $to: d } = s[a],
          c = e.mapping.slice(o);
        (e.replaceRange(c.map(l.pos), c.map(d.pos), a ? r.Ji.empty : t),
          0 == a && y(e, o, (n ? n.isInline : i && i.isTextblock) ? -1 : 1));
      }
    }
    replaceWith(e, t) {
      let n = e.steps.length,
        r = this.ranges;
      for (let i = 0; i < r.length; i++) {
        let { $from: o, $to: s } = r[i],
          a = e.mapping.slice(n),
          l = a.map(o.pos),
          d = a.map(s.pos);
        i ? e.deleteRange(l, d) : (e.replaceRangeWith(l, d, t), y(e, n, t.isInline ? -1 : 1));
      }
    }
    static findFrom(e, t, n = !1) {
      let r = e.parent.inlineContent ? new c(e) : m(e.node(0), e.parent, e.pos, e.index(), t, n);
      if (r) return r;
      for (let r = e.depth - 1; r >= 0; r--) {
        let i =
          t < 0
            ? m(e.node(0), e.node(r), e.before(r + 1), e.index(r), t, n)
            : m(e.node(0), e.node(r), e.after(r + 1), e.index(r) + 1, t, n);
        if (i) return i;
      }
      return null;
    }
    static near(e, t = 1) {
      return this.findFrom(e, t) || this.findFrom(e, -t) || new f(e.node(0));
    }
    static atStart(e) {
      return m(e, e, 0, 0, 1) || new f(e);
    }
    static atEnd(e) {
      return m(e, e, e.content.size, e.childCount, -1) || new f(e);
    }
    static fromJSON(e, t) {
      if (!t || !t.type) throw RangeError("Invalid input for Selection.fromJSON");
      let n = o[t.type];
      if (!n) throw RangeError(`No selection type ${t.type} defined`);
      return n.fromJSON(e, t);
    }
    static jsonID(e, t) {
      if (e in o) throw RangeError("Duplicate use of selection JSON ID " + e);
      return ((o[e] = t), (t.prototype.jsonID = e), t);
    }
    getBookmark() {
      return c.between(this.$anchor, this.$head).getBookmark();
    }
  }
  s.prototype.visible = !0;
  class a {
    constructor(e, t) {
      ((this.$from = e), (this.$to = t));
    }
  }
  let l = !1;
  function d(e) {
    l ||
      e.parent.inlineContent ||
      ((l = !0),
      console.warn(
        "TextSelection endpoint not pointing into a node with inline content (" +
          e.parent.type.name +
          ")",
      ));
  }
  class c extends s {
    constructor(e, t = e) {
      (d(e), d(t), super(e, t));
    }
    get $cursor() {
      return this.$anchor.pos == this.$head.pos ? this.$head : null;
    }
    map(e, t) {
      let n = e.resolve(t.map(this.head));
      if (!n.parent.inlineContent) return s.near(n);
      let r = e.resolve(t.map(this.anchor));
      return new c(r.parent.inlineContent ? r : n, n);
    }
    replace(e, t = r.Ji.empty) {
      if ((super.replace(e, t), t == r.Ji.empty)) {
        let t = this.$from.marksAcross(this.$to);
        t && e.ensureMarks(t);
      }
    }
    eq(e) {
      return e instanceof c && e.anchor == this.anchor && e.head == this.head;
    }
    getBookmark() {
      return new u(this.anchor, this.head);
    }
    toJSON() {
      return { type: "text", anchor: this.anchor, head: this.head };
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.anchor || "number" != typeof t.head)
        throw RangeError("Invalid input for TextSelection.fromJSON");
      return new c(e.resolve(t.anchor), e.resolve(t.head));
    }
    static create(e, t, n = t) {
      let r = e.resolve(t);
      return new this(r, n == t ? r : e.resolve(n));
    }
    static between(e, t, n) {
      let r = e.pos - t.pos;
      if (((!n || r) && (n = r >= 0 ? 1 : -1), !t.parent.inlineContent)) {
        let e = s.findFrom(t, n, !0) || s.findFrom(t, -n, !0);
        if (!e) return s.near(t, n);
        t = e.$head;
      }
      return (
        e.parent.inlineContent ||
          (0 == r
            ? (e = t)
            : (e = (s.findFrom(e, -n, !0) || s.findFrom(e, n, !0)).$anchor).pos < t.pos != r < 0 &&
              (e = t)),
        new c(e, t)
      );
    }
  }
  s.jsonID("text", c);
  class u {
    constructor(e, t) {
      ((this.anchor = e), (this.head = t));
    }
    map(e) {
      return new u(e.map(this.anchor), e.map(this.head));
    }
    resolve(e) {
      return c.between(e.resolve(this.anchor), e.resolve(this.head));
    }
  }
  class h extends s {
    constructor(e) {
      let t = e.nodeAfter,
        n = e.node(0).resolve(e.pos + t.nodeSize);
      (super(e, n), (this.node = t));
    }
    map(e, t) {
      let { deleted: n, pos: r } = t.mapResult(this.anchor),
        i = e.resolve(r);
      return n ? s.near(i) : new h(i);
    }
    content() {
      return new r.Ji(r.FK.from(this.node), 0, 0);
    }
    eq(e) {
      return e instanceof h && e.anchor == this.anchor;
    }
    toJSON() {
      return { type: "node", anchor: this.anchor };
    }
    getBookmark() {
      return new p(this.anchor);
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.anchor) throw RangeError("Invalid input for NodeSelection.fromJSON");
      return new h(e.resolve(t.anchor));
    }
    static create(e, t) {
      return new h(e.resolve(t));
    }
    static isSelectable(e) {
      return !e.isText && !1 !== e.type.spec.selectable;
    }
  }
  ((h.prototype.visible = !1), s.jsonID("node", h));
  class p {
    constructor(e) {
      this.anchor = e;
    }
    map(e) {
      let { deleted: t, pos: n } = e.mapResult(this.anchor);
      return t ? new u(n, n) : new p(n);
    }
    resolve(e) {
      let t = e.resolve(this.anchor),
        n = t.nodeAfter;
      return n && h.isSelectable(n) ? new h(t) : s.near(t);
    }
  }
  class f extends s {
    constructor(e) {
      super(e.resolve(0), e.resolve(e.content.size));
    }
    replace(e, t = r.Ji.empty) {
      if (t == r.Ji.empty) {
        e.delete(0, e.doc.content.size);
        let t = s.atStart(e.doc);
        t.eq(e.selection) || e.setSelection(t);
      } else super.replace(e, t);
    }
    toJSON() {
      return { type: "all" };
    }
    static fromJSON(e) {
      return new f(e);
    }
    map(e) {
      return new f(e);
    }
    eq(e) {
      return e instanceof f;
    }
    getBookmark() {
      return g;
    }
  }
  s.jsonID("all", f);
  let g = {
    map() {
      return this;
    },
    resolve: (e) => new f(e),
  };
  function m(e, t, n, r, i, o = !1) {
    if (t.inlineContent) return c.create(e, n);
    for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < t.childCount : s >= 0; s += i) {
      let r = t.child(s);
      if (r.isAtom) {
        if (!o && h.isSelectable(r)) return h.create(e, n - (i < 0 ? r.nodeSize : 0));
      } else {
        let t = m(e, r, n + i, i < 0 ? r.childCount : 0, i, o);
        if (t) return t;
      }
      n += r.nodeSize * i;
    }
    return null;
  }
  function y(e, t, n) {
    let r,
      o = e.steps.length - 1;
    if (o < t) return;
    let a = e.steps[o];
    (a instanceof i.Ln || a instanceof i.Wg) &&
      (e.mapping.maps[o].forEach((e, t, n, i) => {
        null == r && (r = i);
      }),
      e.setSelection(s.near(e.doc.resolve(r), n)));
  }
  class b extends i.dL {
    constructor(e) {
      (super(e.doc),
        (this.curSelectionFor = 0),
        (this.updated = 0),
        (this.meta = Object.create(null)),
        (this.time = Date.now()),
        (this.curSelection = e.selection),
        (this.storedMarks = e.storedMarks));
    }
    get selection() {
      return (
        this.curSelectionFor < this.steps.length &&
          ((this.curSelection = this.curSelection.map(
            this.doc,
            this.mapping.slice(this.curSelectionFor),
          )),
          (this.curSelectionFor = this.steps.length)),
        this.curSelection
      );
    }
    setSelection(e) {
      if (e.$from.doc != this.doc)
        throw RangeError("Selection passed to setSelection must point at the current document");
      return (
        (this.curSelection = e),
        (this.curSelectionFor = this.steps.length),
        (this.updated = (1 | this.updated) & -3),
        (this.storedMarks = null),
        this
      );
    }
    get selectionSet() {
      return (1 & this.updated) > 0;
    }
    setStoredMarks(e) {
      return ((this.storedMarks = e), (this.updated |= 2), this);
    }
    ensureMarks(e) {
      return (
        r.CU.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e),
        this
      );
    }
    addStoredMark(e) {
      return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
    }
    removeStoredMark(e) {
      return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
    }
    get storedMarksSet() {
      return (2 & this.updated) > 0;
    }
    addStep(e, t) {
      (super.addStep(e, t), (this.updated = -3 & this.updated), (this.storedMarks = null));
    }
    setTime(e) {
      return ((this.time = e), this);
    }
    replaceSelection(e) {
      return (this.selection.replace(this, e), this);
    }
    replaceSelectionWith(e, t = !0) {
      let n = this.selection;
      return (
        t &&
          (e = e.mark(
            this.storedMarks ||
              (n.empty ? n.$from.marks() : n.$from.marksAcross(n.$to) || r.CU.none),
          )),
        n.replaceWith(this, e),
        this
      );
    }
    deleteSelection() {
      return (this.selection.replace(this), this);
    }
    insertText(e, t, n) {
      let r = this.doc.type.schema;
      if (null == t) return e ? this.replaceSelectionWith(r.text(e), !0) : this.deleteSelection();
      {
        if ((null == n && (n = t), !e)) return this.deleteRange(t, n);
        let i = this.storedMarks;
        if (!i) {
          let e = this.doc.resolve(t);
          i = n == t ? e.marks() : e.marksAcross(this.doc.resolve(n));
        }
        return (
          this.replaceRangeWith(t, n, r.text(e, i)),
          this.selection.empty ||
            this.selection.to != t + e.length ||
            this.setSelection(s.near(this.selection.$to)),
          this
        );
      }
    }
    setMeta(e, t) {
      return ((this.meta["string" == typeof e ? e : e.key] = t), this);
    }
    getMeta(e) {
      return this.meta["string" == typeof e ? e : e.key];
    }
    get isGeneric() {
      for (let e in this.meta) return !1;
      return !0;
    }
    scrollIntoView() {
      return ((this.updated |= 4), this);
    }
    get scrolledIntoView() {
      return (4 & this.updated) > 0;
    }
  }
  function x(e, t) {
    return t && e ? e.bind(t) : e;
  }
  class v {
    constructor(e, t, n) {
      ((this.name = e), (this.init = x(t.init, n)), (this.apply = x(t.apply, n)));
    }
  }
  let w = [
    new v("doc", {
      init: (e) => e.doc || e.schema.topNodeType.createAndFill(),
      apply: (e) => e.doc,
    }),
    new v("selection", {
      init: (e, t) => e.selection || s.atStart(t.doc),
      apply: (e) => e.selection,
    }),
    new v("storedMarks", {
      init: (e) => e.storedMarks || null,
      apply: (e, t, n, r) => (r.selection.$cursor ? e.storedMarks : null),
    }),
    new v("scrollToSelection", {
      init: () => 0,
      apply: (e, t) => (e.scrolledIntoView ? t + 1 : t),
    }),
  ];
  class S {
    constructor(e, t) {
      ((this.schema = e),
        (this.plugins = []),
        (this.pluginsByKey = Object.create(null)),
        (this.fields = w.slice()),
        t &&
          t.forEach((e) => {
            if (this.pluginsByKey[e.key])
              throw RangeError("Adding different instances of a keyed plugin (" + e.key + ")");
            (this.plugins.push(e),
              (this.pluginsByKey[e.key] = e),
              e.spec.state && this.fields.push(new v(e.key, e.spec.state, e)));
          }));
    }
  }
  class k {
    constructor(e) {
      this.config = e;
    }
    get schema() {
      return this.config.schema;
    }
    get plugins() {
      return this.config.plugins;
    }
    apply(e) {
      return this.applyTransaction(e).state;
    }
    filterTransaction(e, t = -1) {
      for (let n = 0; n < this.config.plugins.length; n++)
        if (n != t) {
          let t = this.config.plugins[n];
          if (t.spec.filterTransaction && !t.spec.filterTransaction.call(t, e, this)) return !1;
        }
      return !0;
    }
    applyTransaction(e) {
      if (!this.filterTransaction(e)) return { state: this, transactions: [] };
      let t = [e],
        n = this.applyInner(e),
        r = null;
      for (;;) {
        let i = !1;
        for (let o = 0; o < this.config.plugins.length; o++) {
          let s = this.config.plugins[o];
          if (s.spec.appendTransaction) {
            let a = r ? r[o].n : 0,
              l = r ? r[o].state : this,
              d = a < t.length && s.spec.appendTransaction.call(s, a ? t.slice(a) : t, l, n);
            if (d && n.filterTransaction(d, o)) {
              if ((d.setMeta("appendedTransaction", e), !r)) {
                r = [];
                for (let e = 0; e < this.config.plugins.length; e++)
                  r.push(e < o ? { state: n, n: t.length } : { state: this, n: 0 });
              }
              (t.push(d), (n = n.applyInner(d)), (i = !0));
            }
            r && (r[o] = { state: n, n: t.length });
          }
        }
        if (!i) return { state: n, transactions: t };
      }
    }
    applyInner(e) {
      if (!e.before.eq(this.doc)) throw RangeError("Applying a mismatched transaction");
      let t = new k(this.config),
        n = this.config.fields;
      for (let r = 0; r < n.length; r++) {
        let i = n[r];
        t[i.name] = i.apply(e, this[i.name], this, t);
      }
      return t;
    }
    get tr() {
      return new b(this);
    }
    static create(e) {
      let t = new S(e.doc ? e.doc.type.schema : e.schema, e.plugins),
        n = new k(t);
      for (let r = 0; r < t.fields.length; r++) n[t.fields[r].name] = t.fields[r].init(e, n);
      return n;
    }
    reconfigure(e) {
      let t = new S(this.schema, e.plugins),
        n = t.fields,
        r = new k(t);
      for (let t = 0; t < n.length; t++) {
        let i = n[t].name;
        r[i] = this.hasOwnProperty(i) ? this[i] : n[t].init(e, r);
      }
      return r;
    }
    toJSON(e) {
      let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
      if (
        (this.storedMarks && (t.storedMarks = this.storedMarks.map((e) => e.toJSON())),
        e && "object" == typeof e)
      )
        for (let n in e) {
          if ("doc" == n || "selection" == n)
            throw RangeError("The JSON fields `doc` and `selection` are reserved");
          let r = e[n],
            i = r.spec.state;
          i && i.toJSON && (t[n] = i.toJSON.call(r, this[r.key]));
        }
      return t;
    }
    static fromJSON(e, t, n) {
      if (!t) throw RangeError("Invalid input for EditorState.fromJSON");
      if (!e.schema) throw RangeError("Required config field 'schema' missing");
      let i = new S(e.schema, e.plugins),
        o = new k(i);
      return (
        i.fields.forEach((i) => {
          if ("doc" == i.name) o.doc = r.bP.fromJSON(e.schema, t.doc);
          else if ("selection" == i.name) o.selection = s.fromJSON(o.doc, t.selection);
          else if ("storedMarks" == i.name)
            t.storedMarks && (o.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
          else {
            if (n)
              for (let r in n) {
                let s = n[r],
                  a = s.spec.state;
                if (
                  s.key == i.name &&
                  a &&
                  a.fromJSON &&
                  Object.prototype.hasOwnProperty.call(t, r)
                ) {
                  o[i.name] = a.fromJSON.call(s, e, t[r], o);
                  return;
                }
              }
            o[i.name] = i.init(e, o);
          }
        }),
        o
      );
    }
  }
  class C {
    constructor(e) {
      ((this.spec = e),
        (this.props = {}),
        e.props &&
          (function e(t, n, r) {
            for (let i in t) {
              let o = t[i];
              (o instanceof Function
                ? (o = o.bind(n))
                : "handleDOMEvents" == i && (o = e(o, n, {})),
                (r[i] = o));
            }
            return r;
          })(e.props, this, this.props),
        (this.key = e.key ? e.key.key : P("plugin")));
    }
    getState(e) {
      return e[this.key];
    }
  }
  let T = Object.create(null);
  function P(e) {
    return e in T ? e + "$" + ++T[e] : ((T[e] = 0), e + "$");
  }
  class E {
    constructor(e = "key") {
      this.key = P(e);
    }
    get(e) {
      return e.config.pluginsByKey[this.key];
    }
    getState(e) {
      return e[this.key];
    }
  }
};
export default factory;
