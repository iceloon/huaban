// Webpack 4669
const factory = (e, t, n) => {
  "use strict";
  function r(e) {
    this.content = e;
  }
  function i(e) {
    return e >= 56320 && e < 57344;
  }
  function o(e) {
    return e >= 55296 && e < 56320;
  }
  (n.d(t, {
    S4: () => H,
    ZF: () => J,
    FK: () => s,
    CU: () => c,
    sX: () => R,
    bP: () => T,
    u$: () => k,
    vI: () => u,
    Sj: () => N,
    Ji: () => h,
  }),
    (r.prototype = {
      constructor: r,
      find: function (e) {
        for (var t = 0; t < this.content.length; t += 2) if (this.content[t] === e) return t;
        return -1;
      },
      get: function (e) {
        var t = this.find(e);
        return -1 == t ? void 0 : this.content[t + 1];
      },
      update: function (e, t, n) {
        var i = n && n != e ? this.remove(n) : this,
          o = i.find(e),
          s = i.content.slice();
        return (-1 == o ? s.push(n || e, t) : ((s[o + 1] = t), n && (s[o] = n)), new r(s));
      },
      remove: function (e) {
        var t = this.find(e);
        if (-1 == t) return this;
        var n = this.content.slice();
        return (n.splice(t, 2), new r(n));
      },
      addToStart: function (e, t) {
        return new r([e, t].concat(this.remove(e).content));
      },
      addToEnd: function (e, t) {
        var n = this.remove(e).content.slice();
        return (n.push(e, t), new r(n));
      },
      addBefore: function (e, t, n) {
        var i = this.remove(t),
          o = i.content.slice(),
          s = i.find(e);
        return (o.splice(-1 == s ? o.length : s, 0, t, n), new r(o));
      },
      forEach: function (e) {
        for (var t = 0; t < this.content.length; t += 2) e(this.content[t], this.content[t + 1]);
      },
      prepend: function (e) {
        return (e = r.from(e)).size ? new r(e.content.concat(this.subtract(e).content)) : this;
      },
      append: function (e) {
        return (e = r.from(e)).size ? new r(this.subtract(e).content.concat(e.content)) : this;
      },
      subtract: function (e) {
        var t = this;
        e = r.from(e);
        for (var n = 0; n < e.content.length; n += 2) t = t.remove(e.content[n]);
        return t;
      },
      toObject: function () {
        var e = {};
        return (
          this.forEach(function (t, n) {
            e[t] = n;
          }),
          e
        );
      },
      get size() {
        return this.content.length >> 1;
      },
    }),
    (r.from = function (e) {
      if (e instanceof r) return e;
      var t = [];
      if (e) for (var n in e) t.push(n, e[n]);
      return new r(t);
    }));
  class s {
    constructor(e, t) {
      if (((this.content = e), (this.size = t || 0), null == t))
        for (let t = 0; t < e.length; t++) this.size += e[t].nodeSize;
    }
    nodesBetween(e, t, n, r = 0, i) {
      for (let o = 0, s = 0; s < t; o++) {
        let a = this.content[o],
          l = s + a.nodeSize;
        if (l > e && !1 !== n(a, r + s, i || null, o) && a.content.size) {
          let i = s + 1;
          a.nodesBetween(Math.max(0, e - i), Math.min(a.content.size, t - i), n, r + i);
        }
        s = l;
      }
    }
    descendants(e) {
      this.nodesBetween(0, this.size, e);
    }
    textBetween(e, t, n, r) {
      let i = "",
        o = !0;
      return (
        this.nodesBetween(
          e,
          t,
          (s, a) => {
            let l = s.isText
              ? s.text.slice(Math.max(e, a) - a, t - a)
              : s.isLeaf
                ? r
                  ? "function" == typeof r
                    ? r(s)
                    : r
                  : s.type.spec.leafText
                    ? s.type.spec.leafText(s)
                    : ""
                : "";
            (s.isBlock && ((s.isLeaf && l) || s.isTextblock) && n && (o ? (o = !1) : (i += n)),
              (i += l));
          },
          0,
        ),
        i
      );
    }
    append(e) {
      if (!e.size) return this;
      if (!this.size) return e;
      let t = this.lastChild,
        n = e.firstChild,
        r = this.content.slice(),
        i = 0;
      for (
        t.isText && t.sameMarkup(n) && ((r[r.length - 1] = t.withText(t.text + n.text)), (i = 1));
        i < e.content.length;
        i++
      )
        r.push(e.content[i]);
      return new s(r, this.size + e.size);
    }
    cut(e, t = this.size) {
      if (0 == e && t == this.size) return this;
      let n = [],
        r = 0;
      if (t > e)
        for (let i = 0, o = 0; o < t; i++) {
          let s = this.content[i],
            a = o + s.nodeSize;
          (a > e &&
            ((o < e || a > t) &&
              (s = s.isText
                ? s.cut(Math.max(0, e - o), Math.min(s.text.length, t - o))
                : s.cut(Math.max(0, e - o - 1), Math.min(s.content.size, t - o - 1))),
            n.push(s),
            (r += s.nodeSize)),
            (o = a));
        }
      return new s(n, r);
    }
    cutByIndex(e, t) {
      return e == t
        ? s.empty
        : 0 == e && t == this.content.length
          ? this
          : new s(this.content.slice(e, t));
    }
    replaceChild(e, t) {
      let n = this.content[e];
      if (n == t) return this;
      let r = this.content.slice(),
        i = this.size + t.nodeSize - n.nodeSize;
      return ((r[e] = t), new s(r, i));
    }
    addToStart(e) {
      return new s([e].concat(this.content), this.size + e.nodeSize);
    }
    addToEnd(e) {
      return new s(this.content.concat(e), this.size + e.nodeSize);
    }
    eq(e) {
      if (this.content.length != e.content.length) return !1;
      for (let t = 0; t < this.content.length; t++)
        if (!this.content[t].eq(e.content[t])) return !1;
      return !0;
    }
    get firstChild() {
      return this.content.length ? this.content[0] : null;
    }
    get lastChild() {
      return this.content.length ? this.content[this.content.length - 1] : null;
    }
    get childCount() {
      return this.content.length;
    }
    child(e) {
      let t = this.content[e];
      if (!t) throw RangeError("Index " + e + " out of range for " + this);
      return t;
    }
    maybeChild(e) {
      return this.content[e] || null;
    }
    forEach(e) {
      for (let t = 0, n = 0; t < this.content.length; t++) {
        let r = this.content[t];
        (e(r, n, t), (n += r.nodeSize));
      }
    }
    findDiffStart(e, t = 0) {
      return (function e(t, n, r) {
        for (let s = 0; ; s++) {
          if (s == t.childCount || s == n.childCount)
            return t.childCount == n.childCount ? null : r;
          let a = t.child(s),
            l = n.child(s);
          if (a == l) {
            r += a.nodeSize;
            continue;
          }
          if (!a.sameMarkup(l)) return r;
          if (a.isText && a.text != l.text) {
            let e = a.text,
              t = l.text,
              n = 0;
            for (; e[n] == t[n]; n++) r++;
            return (
              n &&
                n < e.length &&
                n < t.length &&
                o(e.charCodeAt(n - 1)) &&
                i(e.charCodeAt(n)) &&
                r--,
              r
            );
          }
          if (a.content.size || l.content.size) {
            let t = e(a.content, l.content, r + 1);
            if (null != t) return t;
          }
          r += a.nodeSize;
        }
      })(this, e, t);
    }
    findDiffEnd(e, t = this.size, n = e.size) {
      return (function e(t, n, r, s) {
        for (let a = t.childCount, l = n.childCount; ; ) {
          if (0 == a || 0 == l) return a == l ? null : { a: r, b: s };
          let d = t.child(--a),
            c = n.child(--l),
            u = d.nodeSize;
          if (d == c) {
            ((r -= u), (s -= u));
            continue;
          }
          if (!d.sameMarkup(c)) return { a: r, b: s };
          if (d.isText && d.text != c.text) {
            let e = d.text,
              t = c.text,
              n = e.length,
              a = t.length;
            for (; n > 0 && a > 0 && e[n - 1] == t[a - 1]; ) (n--, a--, r--, s--);
            return (
              n && a && n < e.length && o(e.charCodeAt(n - 1)) && i(e.charCodeAt(n)) && (r++, s++),
              { a: r, b: s }
            );
          }
          if (d.content.size || c.content.size) {
            let t = e(d.content, c.content, r - 1, s - 1);
            if (t) return t;
          }
          ((r -= u), (s -= u));
        }
      })(this, e, t, n);
    }
    findIndex(e) {
      if (0 == e) return l(0, e);
      if (e == this.size) return l(this.content.length, e);
      if (e > this.size || e < 0) throw RangeError(`Position ${e} outside of fragment (${this})`);
      for (let t = 0, n = 0; ; t++) {
        let r = n + this.child(t).nodeSize;
        if (r >= e) {
          if (r == e) return l(t + 1, r);
          return l(t, n);
        }
        n = r;
      }
    }
    toString() {
      return "<" + this.toStringInner() + ">";
    }
    toStringInner() {
      return this.content.join(", ");
    }
    toJSON() {
      return this.content.length ? this.content.map((e) => e.toJSON()) : null;
    }
    static fromJSON(e, t) {
      if (!t) return s.empty;
      if (!Array.isArray(t)) throw RangeError("Invalid input for Fragment.fromJSON");
      return s.fromArray(t.map(e.nodeFromJSON));
    }
    static fromArray(e) {
      if (!e.length) return s.empty;
      let t,
        n = 0;
      for (let r = 0; r < e.length; r++) {
        let i = e[r];
        ((n += i.nodeSize),
          r && i.isText && e[r - 1].sameMarkup(i)
            ? (t || (t = e.slice(0, r)),
              (t[t.length - 1] = i.withText(t[t.length - 1].text + i.text)))
            : t && t.push(i));
      }
      return new s(t || e, n);
    }
    static from(e) {
      if (!e) return s.empty;
      if (e instanceof s) return e;
      if (Array.isArray(e)) return this.fromArray(e);
      if (e.attrs) return new s([e], e.nodeSize);
      throw RangeError(
        "Can not convert " +
          e +
          " to a Fragment" +
          (e.nodesBetween
            ? " (looks like multiple versions of prosemirror-model were loaded)"
            : ""),
      );
    }
  }
  s.empty = new s([], 0);
  let a = { index: 0, offset: 0 };
  function l(e, t) {
    return ((a.index = e), (a.offset = t), a);
  }
  function d(e, t) {
    if (e === t) return !0;
    if (!(e && "object" == typeof e) || !(t && "object" == typeof t)) return !1;
    let n = Array.isArray(e);
    if (Array.isArray(t) != n) return !1;
    if (n) {
      if (e.length != t.length) return !1;
      for (let n = 0; n < e.length; n++) if (!d(e[n], t[n])) return !1;
    } else {
      for (let n in e) if (!(n in t) || !d(e[n], t[n])) return !1;
      for (let n in t) if (!(n in e)) return !1;
    }
    return !0;
  }
  class c {
    constructor(e, t) {
      ((this.type = e), (this.attrs = t));
    }
    addToSet(e) {
      let t,
        n = !1;
      for (let r = 0; r < e.length; r++) {
        let i = e[r];
        if (this.eq(i)) return e;
        if (this.type.excludes(i.type)) t || (t = e.slice(0, r));
        else {
          if (i.type.excludes(this.type)) return e;
          (!n && i.type.rank > this.type.rank && (t || (t = e.slice(0, r)), t.push(this), (n = !0)),
            t && t.push(i));
        }
      }
      return (t || (t = e.slice()), n || t.push(this), t);
    }
    removeFromSet(e) {
      for (let t = 0; t < e.length; t++)
        if (this.eq(e[t])) return e.slice(0, t).concat(e.slice(t + 1));
      return e;
    }
    isInSet(e) {
      for (let t = 0; t < e.length; t++) if (this.eq(e[t])) return !0;
      return !1;
    }
    eq(e) {
      return this == e || (this.type == e.type && d(this.attrs, e.attrs));
    }
    toJSON() {
      let e = { type: this.type.name };
      for (let t in this.attrs) {
        e.attrs = this.attrs;
        break;
      }
      return e;
    }
    static fromJSON(e, t) {
      if (!t) throw RangeError("Invalid input for Mark.fromJSON");
      let n = e.marks[t.type];
      if (!n) throw RangeError(`There is no mark type ${t.type} in this schema`);
      return n.create(t.attrs);
    }
    static sameSet(e, t) {
      if (e == t) return !0;
      if (e.length != t.length) return !1;
      for (let n = 0; n < e.length; n++) if (!e[n].eq(t[n])) return !1;
      return !0;
    }
    static setFrom(e) {
      if (!e || (Array.isArray(e) && 0 == e.length)) return c.none;
      if (e instanceof c) return [e];
      let t = e.slice();
      return (t.sort((e, t) => e.type.rank - t.type.rank), t);
    }
  }
  c.none = [];
  class u extends Error {}
  class h {
    constructor(e, t, n) {
      ((this.content = e), (this.openStart = t), (this.openEnd = n));
    }
    get size() {
      return this.content.size - this.openStart - this.openEnd;
    }
    insertAt(e, t) {
      let n = (function e(t, n, r, i, o, s) {
        let { index: a, offset: l } = t.findIndex(n),
          d = t.maybeChild(a);
        if (l == n || d.isText)
          return s && i <= 0 && o <= 0 && !s.canReplace(a, a, r)
            ? null
            : t.cut(0, n).append(r).append(t.cut(n));
        let c = e(
          d.content,
          n - l - 1,
          r,
          0 == a ? i - 1 : 0,
          a == t.childCount - 1 ? o - 1 : 0,
          d,
        );
        return c && t.replaceChild(a, d.copy(c));
      })(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
      return n && new h(n, this.openStart, this.openEnd);
    }
    removeBetween(e, t) {
      return new h(
        (function e(t, n, r) {
          let { index: i, offset: o } = t.findIndex(n),
            s = t.maybeChild(i),
            { index: a, offset: l } = t.findIndex(r);
          if (o == n || s.isText) {
            if (l != r && !t.child(a).isText) throw RangeError("Removing non-flat range");
            return t.cut(0, n).append(t.cut(r));
          }
          if (i != a) throw RangeError("Removing non-flat range");
          return t.replaceChild(i, s.copy(e(s.content, n - o - 1, r - o - 1)));
        })(this.content, e + this.openStart, t + this.openStart),
        this.openStart,
        this.openEnd,
      );
    }
    eq(e) {
      return (
        this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd
      );
    }
    toString() {
      return this.content + "(" + this.openStart + "," + this.openEnd + ")";
    }
    toJSON() {
      if (!this.content.size) return null;
      let e = { content: this.content.toJSON() };
      return (
        this.openStart > 0 && (e.openStart = this.openStart),
        this.openEnd > 0 && (e.openEnd = this.openEnd),
        e
      );
    }
    static fromJSON(e, t) {
      if (!t) return h.empty;
      let n = t.openStart || 0,
        r = t.openEnd || 0;
      if ("number" != typeof n || "number" != typeof r)
        throw RangeError("Invalid input for Slice.fromJSON");
      return new h(s.fromJSON(e, t.content), n, r);
    }
    static maxOpen(e, t = !0) {
      let n = 0,
        r = 0;
      for (let r = e.firstChild; r && !r.isLeaf && (t || !r.type.spec.isolating); r = r.firstChild)
        n++;
      for (let n = e.lastChild; n && !n.isLeaf && (t || !n.type.spec.isolating); n = n.lastChild)
        r++;
      return new h(e, n, r);
    }
  }
  function p(e, t) {
    if (!t.type.compatibleContent(e.type))
      throw new u("Cannot join " + t.type.name + " onto " + e.type.name);
  }
  function f(e, t, n) {
    let r = e.node(n);
    return (p(r, t.node(n)), r);
  }
  function g(e, t) {
    let n = t.length - 1;
    n >= 0 && e.isText && e.sameMarkup(t[n]) ? (t[n] = e.withText(t[n].text + e.text)) : t.push(e);
  }
  function m(e, t, n, r) {
    let i = (t || e).node(n),
      o = 0,
      s = t ? t.index(n) : i.childCount;
    e && ((o = e.index(n)), e.depth > n ? o++ : e.textOffset && (g(e.nodeAfter, r), o++));
    for (let e = o; e < s; e++) g(i.child(e), r);
    t && t.depth == n && t.textOffset && g(t.nodeBefore, r);
  }
  function y(e, t) {
    if (!e.type.validContent(t)) throw new u("Invalid content for node " + e.type.name);
    return e.copy(t);
  }
  function b(e, t, n) {
    let r = [];
    return (
      m(null, e, n, r),
      e.depth > n && g(y(f(e, t, n + 1), b(e, t, n + 1)), r),
      m(t, null, n, r),
      new s(r)
    );
  }
  h.empty = new h(s.empty, 0, 0);
  class x {
    constructor(e, t, n) {
      ((this.pos = e), (this.path = t), (this.parentOffset = n), (this.depth = t.length / 3 - 1));
    }
    resolveDepth(e) {
      return null == e ? this.depth : e < 0 ? this.depth + e : e;
    }
    get parent() {
      return this.node(this.depth);
    }
    get doc() {
      return this.node(0);
    }
    node(e) {
      return this.path[3 * this.resolveDepth(e)];
    }
    index(e) {
      return this.path[3 * this.resolveDepth(e) + 1];
    }
    indexAfter(e) {
      return (
        (e = this.resolveDepth(e)),
        this.index(e) + (e != this.depth || this.textOffset ? 1 : 0)
      );
    }
    start(e) {
      return 0 == (e = this.resolveDepth(e)) ? 0 : this.path[3 * e - 1] + 1;
    }
    end(e) {
      return ((e = this.resolveDepth(e)), this.start(e) + this.node(e).content.size);
    }
    before(e) {
      if (!(e = this.resolveDepth(e)))
        throw RangeError("There is no position before the top-level node");
      return e == this.depth + 1 ? this.pos : this.path[3 * e - 1];
    }
    after(e) {
      if (!(e = this.resolveDepth(e)))
        throw RangeError("There is no position after the top-level node");
      return e == this.depth + 1 ? this.pos : this.path[3 * e - 1] + this.path[3 * e].nodeSize;
    }
    get textOffset() {
      return this.pos - this.path[this.path.length - 1];
    }
    get nodeAfter() {
      let e = this.parent,
        t = this.index(this.depth);
      if (t == e.childCount) return null;
      let n = this.pos - this.path[this.path.length - 1],
        r = e.child(t);
      return n ? e.child(t).cut(n) : r;
    }
    get nodeBefore() {
      let e = this.index(this.depth),
        t = this.pos - this.path[this.path.length - 1];
      return t ? this.parent.child(e).cut(0, t) : 0 == e ? null : this.parent.child(e - 1);
    }
    posAtIndex(e, t) {
      t = this.resolveDepth(t);
      let n = this.path[3 * t],
        r = 0 == t ? 0 : this.path[3 * t - 1] + 1;
      for (let t = 0; t < e; t++) r += n.child(t).nodeSize;
      return r;
    }
    marks() {
      let e = this.parent,
        t = this.index();
      if (0 == e.content.size) return c.none;
      if (this.textOffset) return e.child(t).marks;
      let n = e.maybeChild(t - 1),
        r = e.maybeChild(t);
      if (!n) {
        let e = n;
        ((n = r), (r = e));
      }
      let i = n.marks;
      for (var o = 0; o < i.length; o++)
        !1 !== i[o].type.spec.inclusive ||
          (r && i[o].isInSet(r.marks)) ||
          (i = i[o--].removeFromSet(i));
      return i;
    }
    marksAcross(e) {
      let t = this.parent.maybeChild(this.index());
      if (!t || !t.isInline) return null;
      let n = t.marks,
        r = e.parent.maybeChild(e.index());
      for (var i = 0; i < n.length; i++)
        !1 !== n[i].type.spec.inclusive ||
          (r && n[i].isInSet(r.marks)) ||
          (n = n[i--].removeFromSet(n));
      return n;
    }
    sharedDepth(e) {
      for (let t = this.depth; t > 0; t--) if (this.start(t) <= e && this.end(t) >= e) return t;
      return 0;
    }
    blockRange(e = this, t) {
      if (e.pos < this.pos) return e.blockRange(this);
      for (
        let n = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0);
        n >= 0;
        n--
      )
        if (e.pos <= this.end(n) && (!t || t(this.node(n)))) return new k(this, e, n);
      return null;
    }
    sameParent(e) {
      return this.pos - this.parentOffset == e.pos - e.parentOffset;
    }
    max(e) {
      return e.pos > this.pos ? e : this;
    }
    min(e) {
      return e.pos < this.pos ? e : this;
    }
    toString() {
      let e = "";
      for (let t = 1; t <= this.depth; t++)
        e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
      return e + ":" + this.parentOffset;
    }
    static resolve(e, t) {
      if (!(t >= 0 && t <= e.content.size)) throw RangeError("Position " + t + " out of range");
      let n = [],
        r = 0,
        i = t;
      for (let t = e; ; ) {
        let { index: e, offset: o } = t.content.findIndex(i),
          s = i - o;
        if ((n.push(t, e, r + o), !s || (t = t.child(e)).isText)) break;
        ((i = s - 1), (r += o + 1));
      }
      return new x(t, n, i);
    }
    static resolveCached(e, t) {
      let n = S.get(e);
      if (n)
        for (let e = 0; e < n.elts.length; e++) {
          let r = n.elts[e];
          if (r.pos == t) return r;
        }
      else S.set(e, (n = new v()));
      let r = (n.elts[n.i] = x.resolve(e, t));
      return ((n.i = (n.i + 1) % w), r);
    }
  }
  class v {
    constructor() {
      ((this.elts = []), (this.i = 0));
    }
  }
  let w = 12,
    S = new WeakMap();
  class k {
    constructor(e, t, n) {
      ((this.$from = e), (this.$to = t), (this.depth = n));
    }
    get start() {
      return this.$from.before(this.depth + 1);
    }
    get end() {
      return this.$to.after(this.depth + 1);
    }
    get parent() {
      return this.$from.node(this.depth);
    }
    get startIndex() {
      return this.$from.index(this.depth);
    }
    get endIndex() {
      return this.$to.indexAfter(this.depth);
    }
  }
  let C = Object.create(null);
  class T {
    constructor(e, t, n, r = c.none) {
      ((this.type = e), (this.attrs = t), (this.marks = r), (this.content = n || s.empty));
    }
    get children() {
      return this.content.content;
    }
    get nodeSize() {
      return this.isLeaf ? 1 : 2 + this.content.size;
    }
    get childCount() {
      return this.content.childCount;
    }
    child(e) {
      return this.content.child(e);
    }
    maybeChild(e) {
      return this.content.maybeChild(e);
    }
    forEach(e) {
      this.content.forEach(e);
    }
    nodesBetween(e, t, n, r = 0) {
      this.content.nodesBetween(e, t, n, r, this);
    }
    descendants(e) {
      this.nodesBetween(0, this.content.size, e);
    }
    get textContent() {
      return this.isLeaf && this.type.spec.leafText
        ? this.type.spec.leafText(this)
        : this.textBetween(0, this.content.size, "");
    }
    textBetween(e, t, n, r) {
      return this.content.textBetween(e, t, n, r);
    }
    get firstChild() {
      return this.content.firstChild;
    }
    get lastChild() {
      return this.content.lastChild;
    }
    eq(e) {
      return this == e || (this.sameMarkup(e) && this.content.eq(e.content));
    }
    sameMarkup(e) {
      return this.hasMarkup(e.type, e.attrs, e.marks);
    }
    hasMarkup(e, t, n) {
      return (
        this.type == e &&
        d(this.attrs, t || e.defaultAttrs || C) &&
        c.sameSet(this.marks, n || c.none)
      );
    }
    copy(e = null) {
      return e == this.content ? this : new T(this.type, this.attrs, e, this.marks);
    }
    mark(e) {
      return e == this.marks ? this : new T(this.type, this.attrs, this.content, e);
    }
    cut(e, t = this.content.size) {
      return 0 == e && t == this.content.size ? this : this.copy(this.content.cut(e, t));
    }
    slice(e, t = this.content.size, n = !1) {
      if (e == t) return h.empty;
      let r = this.resolve(e),
        i = this.resolve(t),
        o = n ? 0 : r.sharedDepth(t),
        s = r.start(o);
      return new h(r.node(o).content.cut(r.pos - s, i.pos - s), r.depth - o, i.depth - o);
    }
    replace(e, t, n) {
      var r = this.resolve(e),
        i = this.resolve(t);
      if (n.openStart > r.depth) throw new u("Inserted content deeper than insertion position");
      if (r.depth - n.openStart != i.depth - n.openEnd) throw new u("Inconsistent open depths");
      return (function e(t, n, r, i) {
        let o = t.index(i),
          a = t.node(i);
        if (o == n.index(i) && i < t.depth - r.openStart) {
          let s = e(t, n, r, i + 1);
          return a.copy(a.content.replaceChild(o, s));
        }
        if (!r.content.size) return y(a, b(t, n, i));
        if (r.openStart || r.openEnd || t.depth != i || n.depth != i) {
          let { start: e, end: o } = (function (e, t) {
            let n = t.depth - e.openStart,
              r = t.node(n).copy(e.content);
            for (let e = n - 1; e >= 0; e--) r = t.node(e).copy(s.from(r));
            return {
              start: r.resolveNoCache(e.openStart + n),
              end: r.resolveNoCache(r.content.size - e.openEnd - n),
            };
          })(r, t);
          return y(
            a,
            (function e(t, n, r, i, o) {
              let a = t.depth > o && f(t, n, o + 1),
                l = i.depth > o && f(r, i, o + 1),
                d = [];
              return (
                m(null, t, o, d),
                a && l && n.index(o) == r.index(o)
                  ? (p(a, l), g(y(a, e(t, n, r, i, o + 1)), d))
                  : (a && g(y(a, b(t, n, o + 1)), d),
                    m(n, r, o, d),
                    l && g(y(l, b(r, i, o + 1)), d)),
                m(i, null, o, d),
                new s(d)
              );
            })(t, e, o, n, i),
          );
        }
        {
          let e = t.parent,
            i = e.content;
          return y(e, i.cut(0, t.parentOffset).append(r.content).append(i.cut(n.parentOffset)));
        }
      })(r, i, n, 0);
    }
    nodeAt(e) {
      for (let t = this; ; ) {
        let { index: n, offset: r } = t.content.findIndex(e);
        if (!(t = t.maybeChild(n))) return null;
        if (r == e || t.isText) return t;
        e -= r + 1;
      }
    }
    childAfter(e) {
      let { index: t, offset: n } = this.content.findIndex(e);
      return { node: this.content.maybeChild(t), index: t, offset: n };
    }
    childBefore(e) {
      if (0 == e) return { node: null, index: 0, offset: 0 };
      let { index: t, offset: n } = this.content.findIndex(e);
      if (n < e) return { node: this.content.child(t), index: t, offset: n };
      let r = this.content.child(t - 1);
      return { node: r, index: t - 1, offset: n - r.nodeSize };
    }
    resolve(e) {
      return x.resolveCached(this, e);
    }
    resolveNoCache(e) {
      return x.resolve(this, e);
    }
    rangeHasMark(e, t, n) {
      let r = !1;
      return (t > e && this.nodesBetween(e, t, (e) => (n.isInSet(e.marks) && (r = !0), !r)), r);
    }
    get isBlock() {
      return this.type.isBlock;
    }
    get isTextblock() {
      return this.type.isTextblock;
    }
    get inlineContent() {
      return this.type.inlineContent;
    }
    get isInline() {
      return this.type.isInline;
    }
    get isText() {
      return this.type.isText;
    }
    get isLeaf() {
      return this.type.isLeaf;
    }
    get isAtom() {
      return this.type.isAtom;
    }
    toString() {
      if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this);
      let e = this.type.name;
      return (
        this.content.size && (e += "(" + this.content.toStringInner() + ")"),
        E(this.marks, e)
      );
    }
    contentMatchAt(e) {
      let t = this.type.contentMatch.matchFragment(this.content, 0, e);
      if (!t) throw Error("Called contentMatchAt on a node with invalid content");
      return t;
    }
    canReplace(e, t, n = s.empty, r = 0, i = n.childCount) {
      let o = this.contentMatchAt(e).matchFragment(n, r, i),
        a = o && o.matchFragment(this.content, t);
      if (!a || !a.validEnd) return !1;
      for (let e = r; e < i; e++) if (!this.type.allowsMarks(n.child(e).marks)) return !1;
      return !0;
    }
    canReplaceWith(e, t, n, r) {
      if (r && !this.type.allowsMarks(r)) return !1;
      let i = this.contentMatchAt(e).matchType(n),
        o = i && i.matchFragment(this.content, t);
      return !!o && o.validEnd;
    }
    canAppend(e) {
      return e.content.size
        ? this.canReplace(this.childCount, this.childCount, e.content)
        : this.type.compatibleContent(e.type);
    }
    check() {
      (this.type.checkContent(this.content),
        _(this.type.attrs, this.attrs, "node", this.type.name));
      let e = c.none;
      for (let t = 0; t < this.marks.length; t++) {
        let n = this.marks[t];
        (_(n.type.attrs, n.attrs, "mark", n.type.name), (e = n.addToSet(e)));
      }
      if (!c.sameSet(e, this.marks))
        throw RangeError(
          `Invalid collection of marks for node ${this.type.name}: ${this.marks.map((e) => e.type.name)}`,
        );
      this.content.forEach((e) => e.check());
    }
    toJSON() {
      let e = { type: this.type.name };
      for (let t in this.attrs) {
        e.attrs = this.attrs;
        break;
      }
      return (
        this.content.size && (e.content = this.content.toJSON()),
        this.marks.length && (e.marks = this.marks.map((e) => e.toJSON())),
        e
      );
    }
    static fromJSON(e, t) {
      let n;
      if (!t) throw RangeError("Invalid input for Node.fromJSON");
      if (t.marks) {
        if (!Array.isArray(t.marks)) throw RangeError("Invalid mark data for Node.fromJSON");
        n = t.marks.map(e.markFromJSON);
      }
      if ("text" == t.type) {
        if ("string" != typeof t.text) throw RangeError("Invalid text node in JSON");
        return e.text(t.text, n);
      }
      let r = s.fromJSON(e, t.content);
      return e.nodeType(t.type).create(t.attrs, r, n);
    }
  }
  T.prototype.text = void 0;
  class P extends T {
    constructor(e, t, n, r) {
      if ((super(e, t, null, r), !n)) throw RangeError("Empty text nodes are not allowed");
      this.text = n;
    }
    toString() {
      return this.type.spec.toDebugString
        ? this.type.spec.toDebugString(this)
        : E(this.marks, JSON.stringify(this.text));
    }
    get textContent() {
      return this.text;
    }
    textBetween(e, t) {
      return this.text.slice(e, t);
    }
    get nodeSize() {
      return this.text.length;
    }
    mark(e) {
      return e == this.marks ? this : new P(this.type, this.attrs, this.text, e);
    }
    withText(e) {
      return e == this.text ? this : new P(this.type, this.attrs, e, this.marks);
    }
    cut(e = 0, t = this.text.length) {
      return 0 == e && t == this.text.length ? this : this.withText(this.text.slice(e, t));
    }
    eq(e) {
      return this.sameMarkup(e) && this.text == e.text;
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.text = this.text), e);
    }
  }
  function E(e, t) {
    for (let n = e.length - 1; n >= 0; n--) t = e[n].type.name + "(" + t + ")";
    return t;
  }
  function _(e, t, n, r) {
    for (let i in t)
      if (!(i in e)) throw RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);
    for (let n in e) e[n].validate && e[n].validate(t[n]);
  }
  class I {
    constructor(e) {
      ((this.validEnd = e), (this.next = []), (this.wrapCache = []));
    }
    static parse(e, t) {
      var n;
      let r,
        i = new M(e, t);
      if (null == i.next) return I.empty;
      let o = (function e(t) {
        let n = [];
        do
          n.push(
            (function (t) {
              let n = [];
              do
                n.push(
                  (function (t) {
                    let n = (function (t) {
                      if (t.eat("(")) {
                        let n = e(t);
                        return (t.eat(")") || t.err("Missing closing paren"), n);
                      }
                      if (/\W/.test(t.next)) t.err("Unexpected token '" + t.next + "'");
                      else {
                        let e = (function (e, t) {
                          let n = e.nodeTypes,
                            r = n[t];
                          if (r) return [r];
                          let i = [];
                          for (let e in n) {
                            let r = n[e];
                            r.isInGroup(t) && i.push(r);
                          }
                          return (
                            0 == i.length && e.err("No node type or group '" + t + "' found"),
                            i
                          );
                        })(t, t.next).map(
                          (e) => (
                            null == t.inline
                              ? (t.inline = e.isInline)
                              : t.inline != e.isInline && t.err("Mixing inline and block content"),
                            { type: "name", value: e }
                          ),
                        );
                        return (t.pos++, 1 == e.length ? e[0] : { type: "choice", exprs: e });
                      }
                    })(t);
                    for (;;)
                      if (t.eat("+")) n = { type: "plus", expr: n };
                      else if (t.eat("*")) n = { type: "star", expr: n };
                      else if (t.eat("?")) n = { type: "opt", expr: n };
                      else if (t.eat("{"))
                        n = (function (e, t) {
                          let n = A(e),
                            r = n;
                          return (
                            e.eat(",") && (r = "}" != e.next ? A(e) : -1),
                            e.eat("}") || e.err("Unclosed braced range"),
                            { type: "range", min: n, max: r, expr: t }
                          );
                        })(t, n);
                      else break;
                    return n;
                  })(t),
                );
              while (t.next && ")" != t.next && "|" != t.next);
              return 1 == n.length ? n[0] : { type: "seq", exprs: n };
            })(t),
          );
        while (t.eat("|"));
        return 1 == n.length ? n[0] : { type: "choice", exprs: n };
      })(i);
      i.next && i.err("Unexpected trailing text");
      let s =
        ((n = (function (e) {
          let t = [[]];
          return (
            i(
              (function e(t, o) {
                if ("choice" == t.type) return t.exprs.reduce((t, n) => t.concat(e(n, o)), []);
                if ("seq" == t.type)
                  for (let r = 0; ; r++) {
                    let s = e(t.exprs[r], o);
                    if (r == t.exprs.length - 1) return s;
                    i(s, (o = n()));
                  }
                else if ("star" == t.type) {
                  let s = n();
                  return (r(o, s), i(e(t.expr, s), s), [r(s)]);
                } else if ("plus" == t.type) {
                  let s = n();
                  return (i(e(t.expr, o), s), i(e(t.expr, s), s), [r(s)]);
                } else if ("opt" == t.type) return [r(o)].concat(e(t.expr, o));
                else if ("range" == t.type) {
                  let s = o;
                  for (let r = 0; r < t.min; r++) {
                    let r = n();
                    (i(e(t.expr, s), r), (s = r));
                  }
                  if (-1 == t.max) i(e(t.expr, s), s);
                  else
                    for (let o = t.min; o < t.max; o++) {
                      let o = n();
                      (r(s, o), i(e(t.expr, s), o), (s = o));
                    }
                  return [r(s)];
                } else if ("name" == t.type) return [r(o, void 0, t.value)];
                else throw Error("Unknown expr type");
              })(e, 0),
              n(),
            ),
            t
          );
          function n() {
            return t.push([]) - 1;
          }
          function r(e, n, r) {
            let i = { term: r, to: n };
            return (t[e].push(i), i);
          }
          function i(e, t) {
            e.forEach((e) => (e.to = t));
          }
        })(o)),
        (r = Object.create(null)),
        (function e(t) {
          let i = [];
          t.forEach((e) => {
            n[e].forEach(({ term: e, to: t }) => {
              let r;
              if (e) {
                for (let t = 0; t < i.length; t++) i[t][0] == e && (r = i[t][1]);
                O(n, t).forEach((t) => {
                  (r || i.push([e, (r = [])]), -1 == r.indexOf(t) && r.push(t));
                });
              }
            });
          });
          let o = (r[t.join(",")] = new I(t.indexOf(n.length - 1) > -1));
          for (let t = 0; t < i.length; t++) {
            let n = i[t][1].sort(j);
            o.next.push({ type: i[t][0], next: r[n.join(",")] || e(n) });
          }
          return o;
        })(O(n, 0)));
      return (
        (function (e, t) {
          for (let n = 0, r = [e]; n < r.length; n++) {
            let e = r[n],
              i = !e.validEnd,
              o = [];
            for (let t = 0; t < e.next.length; t++) {
              let { type: n, next: s } = e.next[t];
              (o.push(n.name),
                i && !(n.isText || n.hasRequiredAttrs()) && (i = !1),
                -1 == r.indexOf(s) && r.push(s));
            }
            i &&
              t.err(
                "Only non-generatable nodes (" +
                  o.join(", ") +
                  ") in a required position (see https://prosemirror.net/docs/guide/#generatable)",
              );
          }
        })(s, i),
        s
      );
    }
    matchType(e) {
      for (let t = 0; t < this.next.length; t++)
        if (this.next[t].type == e) return this.next[t].next;
      return null;
    }
    matchFragment(e, t = 0, n = e.childCount) {
      let r = this;
      for (let i = t; r && i < n; i++) r = r.matchType(e.child(i).type);
      return r;
    }
    get inlineContent() {
      return 0 != this.next.length && this.next[0].type.isInline;
    }
    get defaultType() {
      for (let e = 0; e < this.next.length; e++) {
        let { type: t } = this.next[e];
        if (!(t.isText || t.hasRequiredAttrs())) return t;
      }
      return null;
    }
    compatible(e) {
      for (let t = 0; t < this.next.length; t++)
        for (let n = 0; n < e.next.length; n++) if (this.next[t].type == e.next[n].type) return !0;
      return !1;
    }
    fillBefore(e, t = !1, n = 0) {
      let r = [this];
      return (function i(o, a) {
        let l = o.matchFragment(e, n);
        if (l && (!t || l.validEnd)) return s.from(a.map((e) => e.createAndFill()));
        for (let e = 0; e < o.next.length; e++) {
          let { type: t, next: n } = o.next[e];
          if (!(t.isText || t.hasRequiredAttrs()) && -1 == r.indexOf(n)) {
            r.push(n);
            let e = i(n, a.concat(t));
            if (e) return e;
          }
        }
        return null;
      })(this, []);
    }
    findWrapping(e) {
      for (let t = 0; t < this.wrapCache.length; t += 2)
        if (this.wrapCache[t] == e) return this.wrapCache[t + 1];
      let t = this.computeWrapping(e);
      return (this.wrapCache.push(e, t), t);
    }
    computeWrapping(e) {
      let t = Object.create(null),
        n = [{ match: this, type: null, via: null }];
      for (; n.length; ) {
        let r = n.shift(),
          i = r.match;
        if (i.matchType(e)) {
          let e = [];
          for (let t = r; t.type; t = t.via) e.push(t.type);
          return e.reverse();
        }
        for (let e = 0; e < i.next.length; e++) {
          let { type: o, next: s } = i.next[e];
          o.isLeaf ||
            o.hasRequiredAttrs() ||
            o.name in t ||
            (r.type && !s.validEnd) ||
            (n.push({ match: o.contentMatch, type: o, via: r }), (t[o.name] = !0));
        }
      }
      return null;
    }
    get edgeCount() {
      return this.next.length;
    }
    edge(e) {
      if (e >= this.next.length) throw RangeError(`There's no ${e}th edge in this content match`);
      return this.next[e];
    }
    toString() {
      let e = [];
      return (
        !(function t(n) {
          e.push(n);
          for (let r = 0; r < n.next.length; r++)
            -1 == e.indexOf(n.next[r].next) && t(n.next[r].next);
        })(this),
        e
          .map((t, n) => {
            let r = n + (t.validEnd ? "*" : " ") + " ";
            for (let n = 0; n < t.next.length; n++)
              r += (n ? ", " : "") + t.next[n].type.name + "->" + e.indexOf(t.next[n].next);
            return r;
          })
          .join("\n")
      );
    }
  }
  I.empty = new I(!0);
  class M {
    constructor(e, t) {
      ((this.string = e),
        (this.nodeTypes = t),
        (this.inline = null),
        (this.pos = 0),
        (this.tokens = e.split(/\s*(?=\b|\W|$)/)),
        "" == this.tokens[this.tokens.length - 1] && this.tokens.pop(),
        "" == this.tokens[0] && this.tokens.shift());
    }
    get next() {
      return this.tokens[this.pos];
    }
    eat(e) {
      return this.next == e && (this.pos++ || !0);
    }
    err(e) {
      throw SyntaxError(e + " (in content expression '" + this.string + "')");
    }
  }
  function A(e) {
    /\D/.test(e.next) && e.err("Expected number, got '" + e.next + "'");
    let t = Number(e.next);
    return (e.pos++, t);
  }
  function j(e, t) {
    return t - e;
  }
  function O(e, t) {
    let n = [];
    return (
      (function t(r) {
        let i = e[r];
        if (1 == i.length && !i[0].term) return t(i[0].to);
        n.push(r);
        for (let e = 0; e < i.length; e++) {
          let { term: r, to: o } = i[e];
          r || -1 != n.indexOf(o) || t(o);
        }
      })(t),
      n.sort(j)
    );
  }
  function z(e) {
    let t = Object.create(null);
    for (let n in e) {
      let r = e[n];
      if (!r.hasDefault) return null;
      t[n] = r.default;
    }
    return t;
  }
  function L(e, t) {
    let n = Object.create(null);
    for (let r in e) {
      let i = e[r],
        o = t && t[r];
      if (void 0 === o)
        if (i.hasDefault) o = i.default;
        else throw RangeError("No value supplied for attribute " + r);
      else i.validate && i.validate(o);
      n[r] = o;
    }
    return n;
  }
  function D(e, t) {
    let n = Object.create(null);
    if (t) for (let r in t) n[r] = new F(e, r, t[r]);
    return n;
  }
  class $ {
    constructor(e, t, n) {
      ((this.name = e),
        (this.schema = t),
        (this.spec = n),
        (this.markSet = null),
        (this.groups = n.group ? n.group.split(" ") : []),
        (this.attrs = D(e, n.attrs)),
        (this.defaultAttrs = z(this.attrs)),
        (this.contentMatch = null),
        (this.inlineContent = null),
        (this.isBlock = !(n.inline || "text" == e)),
        (this.isText = "text" == e));
    }
    get isInline() {
      return !this.isBlock;
    }
    get isTextblock() {
      return this.isBlock && this.inlineContent;
    }
    get isLeaf() {
      return this.contentMatch == I.empty;
    }
    get isAtom() {
      return this.isLeaf || !!this.spec.atom;
    }
    isInGroup(e) {
      return this.groups.indexOf(e) > -1;
    }
    get whitespace() {
      return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
    }
    hasRequiredAttrs() {
      for (let e in this.attrs) if (this.attrs[e].isRequired) return !0;
      return !1;
    }
    compatibleContent(e) {
      return this == e || this.contentMatch.compatible(e.contentMatch);
    }
    computeAttrs(e) {
      return !e && this.defaultAttrs ? this.defaultAttrs : L(this.attrs, e);
    }
    create(e = null, t, n) {
      if (this.isText) throw Error("NodeType.create can't construct text nodes");
      return new T(this, this.computeAttrs(e), s.from(t), c.setFrom(n));
    }
    createChecked(e = null, t, n) {
      return (
        (t = s.from(t)),
        this.checkContent(t),
        new T(this, this.computeAttrs(e), t, c.setFrom(n))
      );
    }
    createAndFill(e = null, t, n) {
      if (((e = this.computeAttrs(e)), (t = s.from(t)).size)) {
        let e = this.contentMatch.fillBefore(t);
        if (!e) return null;
        t = e.append(t);
      }
      let r = this.contentMatch.matchFragment(t),
        i = r && r.fillBefore(s.empty, !0);
      return i ? new T(this, e, t.append(i), c.setFrom(n)) : null;
    }
    validContent(e) {
      let t = this.contentMatch.matchFragment(e);
      if (!t || !t.validEnd) return !1;
      for (let t = 0; t < e.childCount; t++) if (!this.allowsMarks(e.child(t).marks)) return !1;
      return !0;
    }
    checkContent(e) {
      if (!this.validContent(e))
        throw RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
    }
    checkAttrs(e) {}
    allowsMarkType(e) {
      return null == this.markSet || this.markSet.indexOf(e) > -1;
    }
    allowsMarks(e) {
      if (null == this.markSet) return !0;
      for (let t = 0; t < e.length; t++) if (!this.allowsMarkType(e[t].type)) return !1;
      return !0;
    }
    allowedMarks(e) {
      let t;
      if (null == this.markSet) return e;
      for (let n = 0; n < e.length; n++)
        this.allowsMarkType(e[n].type) ? t && t.push(e[n]) : t || (t = e.slice(0, n));
      return t ? (t.length ? t : c.none) : e;
    }
    static compile(e, t) {
      let n = Object.create(null);
      e.forEach((e, r) => (n[e] = new $(e, t, r)));
      let r = t.spec.topNode || "doc";
      if (!n[r]) throw RangeError("Schema is missing its top node type ('" + r + "')");
      if (!n.text) throw RangeError("Every schema needs a 'text' type");
      for (let e in n.text.attrs) throw RangeError("The text node type should not have attributes");
      return n;
    }
  }
  class F {
    constructor(e, t, n) {
      let r;
      ((this.hasDefault = Object.prototype.hasOwnProperty.call(n, "default")),
        (this.default = n.default),
        (this.validate =
          "string" == typeof n.validate
            ? ((r = n.validate.split("|")),
              (n) => {
                let i = null === n ? "null" : typeof n;
                if (0 > r.indexOf(i))
                  throw RangeError(
                    `Expected value of type ${r} for attribute ${t} on type ${e}, got ${i}`,
                  );
              })
            : n.validate));
    }
    get isRequired() {
      return !this.hasDefault;
    }
  }
  class R {
    constructor(e, t, n, r) {
      ((this.name = e),
        (this.rank = t),
        (this.schema = n),
        (this.spec = r),
        (this.attrs = D(e, r.attrs)),
        (this.excluded = null));
      let i = z(this.attrs);
      this.instance = i ? new c(this, i) : null;
    }
    create(e = null) {
      return !e && this.instance ? this.instance : new c(this, L(this.attrs, e));
    }
    static compile(e, t) {
      let n = Object.create(null),
        r = 0;
      return (e.forEach((e, i) => (n[e] = new R(e, r++, t, i))), n);
    }
    removeFromSet(e) {
      for (var t = 0; t < e.length; t++)
        e[t].type == this && ((e = e.slice(0, t).concat(e.slice(t + 1))), t--);
      return e;
    }
    isInSet(e) {
      for (let t = 0; t < e.length; t++) if (e[t].type == this) return e[t];
    }
    excludes(e) {
      return this.excluded.indexOf(e) > -1;
    }
  }
  class N {
    constructor(e) {
      ((this.linebreakReplacement = null), (this.cached = Object.create(null)));
      let t = (this.spec = {});
      for (let n in e) t[n] = e[n];
      ((t.nodes = r.from(e.nodes)),
        (t.marks = r.from(e.marks || {})),
        (this.nodes = $.compile(this.spec.nodes, this)),
        (this.marks = R.compile(this.spec.marks, this)));
      let n = Object.create(null);
      for (let e in this.nodes) {
        if (e in this.marks) throw RangeError(e + " can not be both a node and a mark");
        let t = this.nodes[e],
          r = t.spec.content || "",
          i = t.spec.marks;
        if (
          ((t.contentMatch = n[r] || (n[r] = I.parse(r, this.nodes))),
          (t.inlineContent = t.contentMatch.inlineContent),
          t.spec.linebreakReplacement)
        ) {
          if (this.linebreakReplacement) throw RangeError("Multiple linebreak nodes defined");
          if (!t.isInline || !t.isLeaf)
            throw RangeError("Linebreak replacement nodes must be inline leaf nodes");
          this.linebreakReplacement = t;
        }
        t.markSet =
          "_" == i ? null : i ? B(this, i.split(" ")) : "" != i && t.inlineContent ? null : [];
      }
      for (let e in this.marks) {
        let t = this.marks[e],
          n = t.spec.excludes;
        t.excluded = null == n ? [t] : "" == n ? [] : B(this, n.split(" "));
      }
      ((this.nodeFromJSON = (e) => T.fromJSON(this, e)),
        (this.markFromJSON = (e) => c.fromJSON(this, e)),
        (this.topNodeType = this.nodes[this.spec.topNode || "doc"]),
        (this.cached.wrappings = Object.create(null)));
    }
    node(e, t = null, n, r) {
      if ("string" == typeof e) e = this.nodeType(e);
      else if (e instanceof $) {
        if (e.schema != this)
          throw RangeError("Node type from different schema used (" + e.name + ")");
      } else throw RangeError("Invalid node type: " + e);
      return e.createChecked(t, n, r);
    }
    text(e, t) {
      let n = this.nodes.text;
      return new P(n, n.defaultAttrs, e, c.setFrom(t));
    }
    mark(e, t) {
      return ("string" == typeof e && (e = this.marks[e]), e.create(t));
    }
    nodeType(e) {
      let t = this.nodes[e];
      if (!t) throw RangeError("Unknown node type: " + e);
      return t;
    }
  }
  function B(e, t) {
    let n = [];
    for (let r = 0; r < t.length; r++) {
      let i = t[r],
        o = e.marks[i],
        s = o;
      if (o) n.push(o);
      else
        for (let t in e.marks) {
          let r = e.marks[t];
          ("_" == i || (r.spec.group && r.spec.group.split(" ").indexOf(i) > -1)) &&
            n.push((s = r));
        }
      if (!s) throw SyntaxError("Unknown mark type: '" + t[r] + "'");
    }
    return n;
  }
  class H {
    constructor(e, t) {
      ((this.schema = e), (this.rules = t), (this.tags = []), (this.styles = []));
      let n = (this.matchedStyles = []);
      (t.forEach((e) => {
        if (null != e.tag) this.tags.push(e);
        else if (null != e.style) {
          let t = /[^=]*/.exec(e.style)[0];
          (0 > n.indexOf(t) && n.push(t), this.styles.push(e));
        }
      }),
        (this.normalizeLists = !this.tags.some((t) => {
          if (!/^(ul|ol)\b/.test(t.tag) || !t.node) return !1;
          let n = e.nodes[t.node];
          return n.contentMatch.matchType(n);
        })));
    }
    parse(e, t = {}) {
      let n = new X(this, t, !1);
      return (n.addAll(e, c.none, t.from, t.to), n.finish());
    }
    parseSlice(e, t = {}) {
      let n = new X(this, t, !0);
      return (n.addAll(e, c.none, t.from, t.to), h.maxOpen(n.finish()));
    }
    matchTag(e, t, n) {
      for (let o = n ? this.tags.indexOf(n) + 1 : 0; o < this.tags.length; o++) {
        var r, i;
        let n = this.tags[o];
        if (
          ((r = e),
          (i = n.tag),
          (
            r.matches ||
            r.msMatchesSelector ||
            r.webkitMatchesSelector ||
            r.mozMatchesSelector
          ).call(r, i) &&
            (void 0 === n.namespace || e.namespaceURI == n.namespace) &&
            (!n.context || t.matchesContext(n.context)))
        ) {
          if (n.getAttrs) {
            let t = n.getAttrs(e);
            if (!1 === t) continue;
            n.attrs = t || void 0;
          }
          return n;
        }
      }
    }
    matchStyle(e, t, n, r) {
      for (let i = r ? this.styles.indexOf(r) + 1 : 0; i < this.styles.length; i++) {
        let r = this.styles[i],
          o = r.style;
        if (
          0 == o.indexOf(e) &&
          (!r.context || n.matchesContext(r.context)) &&
          (!(o.length > e.length) || (61 == o.charCodeAt(e.length) && o.slice(e.length + 1) == t))
        ) {
          if (r.getAttrs) {
            let e = r.getAttrs(t);
            if (!1 === e) continue;
            r.attrs = e || void 0;
          }
          return r;
        }
      }
    }
    static schemaRules(e) {
      let t = [];
      function n(e) {
        let n = null == e.priority ? 50 : e.priority,
          r = 0;
        for (; r < t.length; r++) {
          let e = t[r];
          if ((null == e.priority ? 50 : e.priority) < n) break;
        }
        t.splice(r, 0, e);
      }
      for (let t in e.marks) {
        let r = e.marks[t].spec.parseDOM;
        r &&
          r.forEach((e) => {
            (n((e = q(e))), e.mark || e.ignore || e.clearMark || (e.mark = t));
          });
      }
      for (let t in e.nodes) {
        let r = e.nodes[t].spec.parseDOM;
        r &&
          r.forEach((e) => {
            (n((e = q(e))), e.node || e.ignore || e.mark || (e.node = t));
          });
      }
      return t;
    }
    static fromSchema(e) {
      return e.cached.domParser || (e.cached.domParser = new H(e, H.schemaRules(e)));
    }
  }
  let U = {
      address: !0,
      article: !0,
      aside: !0,
      blockquote: !0,
      body: !0,
      canvas: !0,
      dd: !0,
      div: !0,
      dl: !0,
      fieldset: !0,
      figcaption: !0,
      figure: !0,
      footer: !0,
      form: !0,
      h1: !0,
      h2: !0,
      h3: !0,
      h4: !0,
      h5: !0,
      h6: !0,
      header: !0,
      hgroup: !0,
      hr: !0,
      li: !0,
      noscript: !0,
      ol: !0,
      output: !0,
      p: !0,
      pre: !0,
      section: !0,
      table: !0,
      tfoot: !0,
      ul: !0,
    },
    W = { head: !0, noscript: !0, object: !0, script: !0, style: !0, title: !0 },
    Y = { ol: !0, ul: !0 };
  function K(e, t, n) {
    return null != t ? !!t | (2 * ("full" === t)) : e && "pre" == e.whitespace ? 3 : -5 & n;
  }
  class V {
    constructor(e, t, n, r, i, o) {
      ((this.type = e),
        (this.attrs = t),
        (this.marks = n),
        (this.solid = r),
        (this.options = o),
        (this.content = []),
        (this.activeMarks = c.none),
        (this.match = i || (4 & o ? null : e.contentMatch)));
    }
    findWrapping(e) {
      if (!this.match) {
        if (!this.type) return [];
        let t = this.type.contentMatch.fillBefore(s.from(e));
        if (t) this.match = this.type.contentMatch.matchFragment(t);
        else {
          let t = this.type.contentMatch,
            n;
          return (n = t.findWrapping(e.type)) ? ((this.match = t), n) : null;
        }
      }
      return this.match.findWrapping(e.type);
    }
    finish(e) {
      if (!(1 & this.options)) {
        let e = this.content[this.content.length - 1],
          t;
        e &&
          e.isText &&
          (t = /[ \t\r\n\u000c]+$/.exec(e.text)) &&
          (e.text.length == t[0].length
            ? this.content.pop()
            : (this.content[this.content.length - 1] = e.withText(
                e.text.slice(0, e.text.length - t[0].length),
              )));
      }
      let t = s.from(this.content);
      return (
        !e && this.match && (t = t.append(this.match.fillBefore(s.empty, !0))),
        this.type ? this.type.create(this.attrs, t, this.marks) : t
      );
    }
    inlineContext(e) {
      return this.type
        ? this.type.inlineContent
        : this.content.length
          ? this.content[0].isInline
          : e.parentNode && !U.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
    }
  }
  class X {
    constructor(e, t, n) {
      ((this.parser = e),
        (this.options = t),
        (this.isOpen = n),
        (this.open = 0),
        (this.localPreserveWS = !1));
      let r = t.topNode,
        i,
        o = K(null, t.preserveWhitespace, 0) | (4 * !!n);
      ((i = r
        ? new V(r.type, r.attrs, c.none, !0, t.topMatch || r.type.contentMatch, o)
        : n
          ? new V(null, null, c.none, !0, null, o)
          : new V(e.schema.topNodeType, null, c.none, !0, null, o)),
        (this.nodes = [i]),
        (this.find = t.findPositions),
        (this.needsBlock = !1));
    }
    get top() {
      return this.nodes[this.open];
    }
    addDOM(e, t) {
      3 == e.nodeType ? this.addTextNode(e, t) : 1 == e.nodeType && this.addElement(e, t);
    }
    addTextNode(e, t) {
      let n = e.nodeValue,
        r = this.top,
        i = 2 & r.options ? "full" : this.localPreserveWS || (1 & r.options) > 0,
        { schema: o } = this.parser;
      if ("full" === i || r.inlineContext(e) || /[^ \t\r\n\u000c]/.test(n)) {
        if (i)
          if ("full" === i) n = n.replace(/\r\n?/g, "\n");
          else if (
            o.linebreakReplacement &&
            /[\r\n]/.test(n) &&
            this.top.findWrapping(o.linebreakReplacement.create())
          ) {
            let e = n.split(/\r?\n|\r/);
            for (let n = 0; n < e.length; n++)
              (n && this.insertNode(o.linebreakReplacement.create(), t, !0),
                e[n] && this.insertNode(o.text(e[n]), t, !/\S/.test(e[n])));
            n = "";
          } else n = n.replace(/\r?\n|\r/g, " ");
        else if (
          ((n = n.replace(/[ \t\r\n\u000c]+/g, " ")),
          /^[ \t\r\n\u000c]/.test(n) && this.open == this.nodes.length - 1)
        ) {
          let t = r.content[r.content.length - 1],
            i = e.previousSibling;
          (!t || (i && "BR" == i.nodeName) || (t.isText && /[ \t\r\n\u000c]$/.test(t.text))) &&
            (n = n.slice(1));
        }
        (n && this.insertNode(o.text(n), t, !/\S/.test(n)), this.findInText(e));
      } else this.findInside(e);
    }
    addElement(e, t, n) {
      let r = this.localPreserveWS,
        i = this.top;
      ("PRE" == e.tagName || /pre/.test(e.style && e.style.whiteSpace)) &&
        (this.localPreserveWS = !0);
      let o = e.nodeName.toLowerCase(),
        s;
      Y.hasOwnProperty(o) &&
        this.parser.normalizeLists &&
        (function (e) {
          for (let t = e.firstChild, n = null; t; t = t.nextSibling) {
            let e = 1 == t.nodeType ? t.nodeName.toLowerCase() : null;
            e && Y.hasOwnProperty(e) && n
              ? (n.appendChild(t), (t = n))
              : "li" == e
                ? (n = t)
                : e && (n = null);
          }
        })(e);
      let a =
        (this.options.ruleFromNode && this.options.ruleFromNode(e)) ||
        (s = this.parser.matchTag(e, this, n));
      e: if (a ? a.ignore : W.hasOwnProperty(o)) (this.findInside(e), this.ignoreFallback(e, t));
      else if (!a || a.skip || a.closeParent) {
        a && a.closeParent
          ? (this.open = Math.max(0, this.open - 1))
          : a && a.skip.nodeType && (e = a.skip);
        let n,
          r = this.needsBlock;
        if (U.hasOwnProperty(o))
          (i.content.length && i.content[0].isInline && this.open && (this.open--, (i = this.top)),
            (n = !0),
            i.type || (this.needsBlock = !0));
        else if (!e.firstChild) {
          this.leafFallback(e, t);
          break e;
        }
        let s = a && a.skip ? t : this.readStyles(e, t);
        (s && this.addAll(e, s), n && this.sync(i), (this.needsBlock = r));
      } else {
        let n = this.readStyles(e, t);
        n && this.addElementByRule(e, a, n, !1 === a.consuming ? s : void 0);
      }
      this.localPreserveWS = r;
    }
    leafFallback(e, t) {
      "BR" == e.nodeName &&
        this.top.type &&
        this.top.type.inlineContent &&
        this.addTextNode(e.ownerDocument.createTextNode("\n"), t);
    }
    ignoreFallback(e, t) {
      "BR" != e.nodeName ||
        (this.top.type && this.top.type.inlineContent) ||
        this.findPlace(this.parser.schema.text("-"), t, !0);
    }
    readStyles(e, t) {
      let n = e.style;
      if (n && n.length)
        for (let e = 0; e < this.parser.matchedStyles.length; e++) {
          let r = this.parser.matchedStyles[e],
            i = n.getPropertyValue(r);
          if (i)
            for (let e; ; ) {
              let n = this.parser.matchStyle(r, i, this, e);
              if (!n) break;
              if (n.ignore) return null;
              if (
                ((t = n.clearMark
                  ? t.filter((e) => !n.clearMark(e))
                  : t.concat(this.parser.schema.marks[n.mark].create(n.attrs))),
                !1 === n.consuming)
              )
                e = n;
              else break;
            }
        }
      return t;
    }
    addElementByRule(e, t, n, r) {
      let i, o;
      if (t.node)
        if ((o = this.parser.schema.nodes[t.node]).isLeaf)
          this.insertNode(o.create(t.attrs), n, "BR" == e.nodeName) || this.leafFallback(e, n);
        else {
          let e = this.enter(o, t.attrs || null, n, t.preserveWhitespace);
          e && ((i = !0), (n = e));
        }
      else {
        let e = this.parser.schema.marks[t.mark];
        n = n.concat(e.create(t.attrs));
      }
      let s = this.top;
      if (o && o.isLeaf) this.findInside(e);
      else if (r) this.addElement(e, n, r);
      else if (t.getContent)
        (this.findInside(e),
          t.getContent(e, this.parser.schema).forEach((e) => this.insertNode(e, n, !1)));
      else {
        let r = e;
        ("string" == typeof t.contentElement
          ? (r = e.querySelector(t.contentElement))
          : "function" == typeof t.contentElement
            ? (r = t.contentElement(e))
            : t.contentElement && (r = t.contentElement),
          this.findAround(e, r, !0),
          this.addAll(r, n),
          this.findAround(e, r, !1));
      }
      i && this.sync(s) && this.open--;
    }
    addAll(e, t, n, r) {
      let i = n || 0;
      for (
        let o = n ? e.childNodes[n] : e.firstChild, s = null == r ? null : e.childNodes[r];
        o != s;
        o = o.nextSibling, ++i
      )
        (this.findAtPoint(e, i), this.addDOM(o, t));
      this.findAtPoint(e, i);
    }
    findPlace(e, t, n) {
      let r, i;
      for (let t = this.open, o = 0; t >= 0; t--) {
        let s = this.nodes[t],
          a = s.findWrapping(e);
        if (a && (!r || r.length > a.length + o) && ((r = a), (i = s), !a.length)) break;
        if (s.solid) {
          if (n) break;
          o += 2;
        }
      }
      if (!r) return null;
      this.sync(i);
      for (let e = 0; e < r.length; e++) t = this.enterInner(r[e], null, t, !1);
      return t;
    }
    insertNode(e, t, n) {
      if (e.isInline && this.needsBlock && !this.top.type) {
        let e = this.textblockFromContext();
        e && (t = this.enterInner(e, null, t));
      }
      let r = this.findPlace(e, t, n);
      if (r) {
        this.closeExtra();
        let t = this.top;
        t.match && (t.match = t.match.matchType(e.type));
        let n = c.none;
        for (let i of r.concat(e.marks))
          (t.type ? t.type.allowsMarkType(i.type) : G(i.type, e.type)) && (n = i.addToSet(n));
        return (t.content.push(e.mark(n)), !0);
      }
      return !1;
    }
    enter(e, t, n, r) {
      let i = this.findPlace(e.create(t), n, !1);
      return (i && (i = this.enterInner(e, t, n, !0, r)), i);
    }
    enterInner(e, t, n, r = !1, i) {
      this.closeExtra();
      let o = this.top;
      o.match = o.match && o.match.matchType(e);
      let s = K(e, i, o.options);
      4 & o.options && 0 == o.content.length && (s |= 4);
      let a = c.none;
      return (
        (n = n.filter(
          (t) =>
            (o.type ? !o.type.allowsMarkType(t.type) : !G(t.type, e)) || ((a = t.addToSet(a)), !1),
        )),
        this.nodes.push(new V(e, t, a, r, null, s)),
        this.open++,
        n
      );
    }
    closeExtra(e = !1) {
      let t = this.nodes.length - 1;
      if (t > this.open) {
        for (; t > this.open; t--) this.nodes[t - 1].content.push(this.nodes[t].finish(e));
        this.nodes.length = this.open + 1;
      }
    }
    finish() {
      return (
        (this.open = 0),
        this.closeExtra(this.isOpen),
        this.nodes[0].finish(!!(this.isOpen || this.options.topOpen))
      );
    }
    sync(e) {
      for (let t = this.open; t >= 0; t--)
        if (this.nodes[t] == e) return ((this.open = t), !0);
        else this.localPreserveWS && (this.nodes[t].options |= 1);
      return !1;
    }
    get currentPos() {
      this.closeExtra();
      let e = 0;
      for (let t = this.open; t >= 0; t--) {
        let n = this.nodes[t].content;
        for (let t = n.length - 1; t >= 0; t--) e += n[t].nodeSize;
        t && e++;
      }
      return e;
    }
    findAtPoint(e, t) {
      if (this.find)
        for (let n = 0; n < this.find.length; n++)
          this.find[n].node == e &&
            this.find[n].offset == t &&
            (this.find[n].pos = this.currentPos);
    }
    findInside(e) {
      if (this.find)
        for (let t = 0; t < this.find.length; t++)
          null == this.find[t].pos &&
            1 == e.nodeType &&
            e.contains(this.find[t].node) &&
            (this.find[t].pos = this.currentPos);
    }
    findAround(e, t, n) {
      if (e != t && this.find)
        for (let r = 0; r < this.find.length; r++)
          null == this.find[r].pos &&
            1 == e.nodeType &&
            e.contains(this.find[r].node) &&
            t.compareDocumentPosition(this.find[r].node) & (n ? 2 : 4) &&
            (this.find[r].pos = this.currentPos);
    }
    findInText(e) {
      if (this.find)
        for (let t = 0; t < this.find.length; t++)
          this.find[t].node == e &&
            (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
    }
    matchesContext(e) {
      if (e.indexOf("|") > -1) return e.split(/\s*\|\s*/).some(this.matchesContext, this);
      let t = e.split("/"),
        n = this.options.context,
        r = !this.isOpen && (!n || n.parent.type == this.nodes[0].type),
        i = -(n ? n.depth + 1 : 0) + +!r,
        o = (e, s) => {
          for (; e >= 0; e--) {
            let a = t[e];
            if ("" == a) {
              if (e == t.length - 1 || 0 == e) continue;
              for (; s >= i; s--) if (o(e - 1, s)) return !0;
              return !1;
            }
            {
              let e =
                s > 0 || (0 == s && r)
                  ? this.nodes[s].type
                  : n && s >= i
                    ? n.node(s - i).type
                    : null;
              if (!e || (e.name != a && !e.isInGroup(a))) return !1;
              s--;
            }
          }
          return !0;
        };
      return o(t.length - 1, this.open);
    }
    textblockFromContext() {
      let e = this.options.context;
      if (e)
        for (let t = e.depth; t >= 0; t--) {
          let n = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
          if (n && n.isTextblock && n.defaultAttrs) return n;
        }
      for (let e in this.parser.schema.nodes) {
        let t = this.parser.schema.nodes[e];
        if (t.isTextblock && t.defaultAttrs) return t;
      }
    }
  }
  function q(e) {
    let t = {};
    for (let n in e) t[n] = e[n];
    return t;
  }
  function G(e, t) {
    let n = t.schema.nodes;
    for (let r in n) {
      let i = n[r];
      if (!i.allowsMarkType(e)) continue;
      let o = [],
        s = (e) => {
          o.push(e);
          for (let n = 0; n < e.edgeCount; n++) {
            let { type: r, next: i } = e.edge(n);
            if (r == t || (0 > o.indexOf(i) && s(i))) return !0;
          }
        };
      if (s(i.contentMatch)) return !0;
    }
  }
  class J {
    constructor(e, t) {
      ((this.nodes = e), (this.marks = t));
    }
    serializeFragment(e, t = {}, n) {
      n || (n = Q(t).createDocumentFragment());
      let r = n,
        i = [];
      return (
        e.forEach((e) => {
          if (i.length || e.marks.length) {
            let n = 0,
              o = 0;
            for (; n < i.length && o < e.marks.length; ) {
              let t = e.marks[o];
              if (!this.marks[t.type.name]) {
                o++;
                continue;
              }
              if (!t.eq(i[n][0]) || !1 === t.type.spec.spanning) break;
              (n++, o++);
            }
            for (; n < i.length; ) r = i.pop()[1];
            for (; o < e.marks.length; ) {
              let n = e.marks[o++],
                s = this.serializeMark(n, e.isInline, t);
              s && (i.push([n, r]), r.appendChild(s.dom), (r = s.contentDOM || s.dom));
            }
          }
          r.appendChild(this.serializeNodeInner(e, t));
        }),
        n
      );
    }
    serializeNodeInner(e, t) {
      if (e.isText) return Q(t).createTextNode(e.text);
      let { dom: n, contentDOM: r } = et(Q(t), this.nodes[e.type.name](e), null, e.attrs);
      if (r) {
        if (e.isLeaf) throw RangeError("Content hole not allowed in a leaf node spec");
        this.serializeFragment(e.content, t, r);
      }
      return n;
    }
    serializeNode(e, t = {}) {
      let n = this.serializeNodeInner(e, t);
      for (let r = e.marks.length - 1; r >= 0; r--) {
        let i = this.serializeMark(e.marks[r], e.isInline, t);
        i && ((i.contentDOM || i.dom).appendChild(n), (n = i.dom));
      }
      return n;
    }
    serializeMark(e, t, n = {}) {
      let r = this.marks[e.type.name];
      return r && et(Q(n), r(e, t), null, e.attrs);
    }
    static renderSpec(e, t, n = null, r) {
      return "string" == typeof t ? { dom: e.createTextNode(t) } : et(e, t, n, r);
    }
    static fromSchema(e) {
      return (
        e.cached.domSerializer ||
        (e.cached.domSerializer = new J(this.nodesFromSchema(e), this.marksFromSchema(e)))
      );
    }
    static nodesFromSchema(e) {
      let t = Z(e.nodes);
      return (t.text || (t.text = (e) => e.text), t);
    }
    static marksFromSchema(e) {
      return Z(e.marks);
    }
  }
  function Z(e) {
    let t = {};
    for (let n in e) {
      let r = e[n].spec.toDOM;
      r && (t[n] = r);
    }
    return t;
  }
  function Q(e) {
    return e.document || window.document;
  }
  let ee = new WeakMap();
  function et(e, t, n, r) {
    let i, o, s;
    if (1 == t.nodeType) return { dom: t };
    if (t.dom && 1 == t.dom.nodeType) return t;
    let a = t[0],
      l;
    if ("string" != typeof a) throw RangeError("Invalid array passed to renderSpec");
    if (
      r &&
      (void 0 === (o = ee.get(r)) &&
        ee.set(
          r,
          ((s = null),
          !(function e(t) {
            if (t && "object" == typeof t)
              if (Array.isArray(t))
                if ("string" == typeof t[0]) (s || (s = []), s.push(t));
                else for (let n = 0; n < t.length; n++) e(t[n]);
              else for (let n in t) e(t[n]);
          })(r),
          (o = s)),
        ),
      (l = o)) &&
      l.indexOf(t) > -1
    )
      throw RangeError(
        "Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.",
      );
    let d = a.indexOf(" ");
    d > 0 && ((n = a.slice(0, d)), (a = a.slice(d + 1)));
    let c = n ? e.createElementNS(n, a) : e.createElement(a),
      u = t[1],
      h = 1;
    if (u && "object" == typeof u && null == u.nodeType && !Array.isArray(u)) {
      for (let e in ((h = 2), u))
        if (null != u[e]) {
          let t = e.indexOf(" ");
          t > 0
            ? c.setAttributeNS(e.slice(0, t), e.slice(t + 1), u[e])
            : "style" == e && c.style
              ? (c.style.cssText = u[e])
              : c.setAttribute(e, u[e]);
        }
    }
    for (let o = h; o < t.length; o++) {
      let s = t[o];
      if (0 === s) {
        if (o < t.length - 1 || o > h)
          throw RangeError("Content hole must be the only child of its parent node");
        return { dom: c, contentDOM: c };
      }
      if ("string" == typeof s) c.appendChild(e.createTextNode(s));
      else {
        let { dom: t, contentDOM: o } = et(e, s, n, r);
        if ((c.appendChild(t), o)) {
          if (i) throw RangeError("Multiple content holes");
          i = o;
        }
      }
    }
    return { dom: c, contentDOM: i };
  }
};
export default factory;
