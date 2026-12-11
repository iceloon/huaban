// Webpack 8242
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    $L: () => I,
    Ln: () => g,
    N0: () => E,
    Um: () => _,
    Wg: () => m,
    X9: () => s,
    Ys: () => h,
    dL: () => B,
    jP: () => x,
    n9: () => T,
    oM: () => v,
    zy: () => C,
  });
  var r = n(4669);
  class i {
    constructor(e, t, n) {
      ((this.pos = e), (this.delInfo = t), (this.recover = n));
    }
    get deleted() {
      return (8 & this.delInfo) > 0;
    }
    get deletedBefore() {
      return (5 & this.delInfo) > 0;
    }
    get deletedAfter() {
      return (6 & this.delInfo) > 0;
    }
    get deletedAcross() {
      return (4 & this.delInfo) > 0;
    }
  }
  class o {
    constructor(e, t = !1) {
      if (((this.ranges = e), (this.inverted = t), !e.length && o.empty)) return o.empty;
    }
    recover(e) {
      let t = 0,
        n = 65535 & e;
      if (!this.inverted)
        for (let e = 0; e < n; e++) t += this.ranges[3 * e + 2] - this.ranges[3 * e + 1];
      return this.ranges[3 * n] + t + (e - (65535 & e)) / 65536;
    }
    mapResult(e, t = 1) {
      return this._map(e, t, !1);
    }
    map(e, t = 1) {
      return this._map(e, t, !0);
    }
    _map(e, t, n) {
      let r = 0,
        o = this.inverted ? 2 : 1,
        s = this.inverted ? 1 : 2;
      for (let a = 0; a < this.ranges.length; a += 3) {
        let l = this.ranges[a] - (this.inverted ? r : 0);
        if (l > e) break;
        let d = this.ranges[a + o],
          c = this.ranges[a + s],
          u = l + d;
        if (e <= u) {
          let o = d ? (e == l ? -1 : e == u ? 1 : t) : t,
            s = l + r + (o < 0 ? 0 : c);
          if (n) return s;
          let h = e == (t < 0 ? l : u) ? null : a / 3 + (e - l) * 65536,
            p = 0;
          return (
            d && ((p |= e == l ? 2 : e == u ? 1 : 4), (t < 0 ? e != l : e != u) && (p |= 8)),
            new i(s, p, h)
          );
        }
        r += c - d;
      }
      return n ? e + r : new i(e + r, 0, null);
    }
    touches(e, t) {
      let n = 0,
        r = 65535 & t,
        i = this.inverted ? 2 : 1,
        o = this.inverted ? 1 : 2;
      for (let t = 0; t < this.ranges.length; t += 3) {
        let s = this.ranges[t] - (this.inverted ? n : 0);
        if (s > e) break;
        let a = this.ranges[t + i];
        if (e <= s + a && t == 3 * r) return !0;
        n += this.ranges[t + o] - a;
      }
      return !1;
    }
    forEach(e) {
      let t = this.inverted ? 2 : 1,
        n = this.inverted ? 1 : 2;
      for (let r = 0, i = 0; r < this.ranges.length; r += 3) {
        let o = this.ranges[r],
          s = o - (this.inverted ? i : 0),
          a = o + (this.inverted ? 0 : i),
          l = this.ranges[r + t],
          d = this.ranges[r + n];
        (e(s, s + l, a, a + d), (i += d - l));
      }
    }
    invert() {
      return new o(this.ranges, !this.inverted);
    }
    toString() {
      return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
    }
    static offset(e) {
      return 0 == e ? o.empty : new o(e < 0 ? [0, -e, 0] : [0, 0, e]);
    }
  }
  o.empty = new o([]);
  class s {
    constructor(e, t, n = 0, r = e ? e.length : 0) {
      ((this.mirror = t),
        (this.from = n),
        (this.to = r),
        (this._maps = e || []),
        (this.ownData = !(e || t)));
    }
    get maps() {
      return this._maps;
    }
    slice(e = 0, t = this.maps.length) {
      return new s(this._maps, this.mirror, e, t);
    }
    appendMap(e, t) {
      (this.ownData ||
        ((this._maps = this._maps.slice()),
        (this.mirror = this.mirror && this.mirror.slice()),
        (this.ownData = !0)),
        (this.to = this._maps.push(e)),
        null != t && this.setMirror(this._maps.length - 1, t));
    }
    appendMapping(e) {
      for (let t = 0, n = this._maps.length; t < e._maps.length; t++) {
        let r = e.getMirror(t);
        this.appendMap(e._maps[t], null != r && r < t ? n + r : void 0);
      }
    }
    getMirror(e) {
      if (this.mirror) {
        for (let t = 0; t < this.mirror.length; t++)
          if (this.mirror[t] == e) return this.mirror[t + (t % 2 ? -1 : 1)];
      }
    }
    setMirror(e, t) {
      (this.mirror || (this.mirror = []), this.mirror.push(e, t));
    }
    appendMappingInverted(e) {
      for (let t = e.maps.length - 1, n = this._maps.length + e._maps.length; t >= 0; t--) {
        let r = e.getMirror(t);
        this.appendMap(e._maps[t].invert(), null != r && r > t ? n - r - 1 : void 0);
      }
    }
    invert() {
      let e = new s();
      return (e.appendMappingInverted(this), e);
    }
    map(e, t = 1) {
      if (this.mirror) return this._map(e, t, !0);
      for (let n = this.from; n < this.to; n++) e = this._maps[n].map(e, t);
      return e;
    }
    mapResult(e, t = 1) {
      return this._map(e, t, !1);
    }
    _map(e, t, n) {
      let r = 0;
      for (let n = this.from; n < this.to; n++) {
        let i = this._maps[n].mapResult(e, t);
        if (null != i.recover) {
          let t = this.getMirror(n);
          if (null != t && t > n && t < this.to) {
            ((n = t), (e = this._maps[t].recover(i.recover)));
            continue;
          }
        }
        ((r |= i.delInfo), (e = i.pos));
      }
      return n ? e : new i(e, r, null);
    }
  }
  let a = Object.create(null);
  class l {
    getMap() {
      return o.empty;
    }
    merge(e) {
      return null;
    }
    static fromJSON(e, t) {
      if (!t || !t.stepType) throw RangeError("Invalid input for Step.fromJSON");
      let n = a[t.stepType];
      if (!n) throw RangeError(`No step type ${t.stepType} defined`);
      return n.fromJSON(e, t);
    }
    static jsonID(e, t) {
      if (e in a) throw RangeError("Duplicate use of step JSON ID " + e);
      return ((a[e] = t), (t.prototype.jsonID = e), t);
    }
  }
  class d {
    constructor(e, t) {
      ((this.doc = e), (this.failed = t));
    }
    static ok(e) {
      return new d(e, null);
    }
    static fail(e) {
      return new d(null, e);
    }
    static fromReplace(e, t, n, i) {
      try {
        return d.ok(e.replace(t, n, i));
      } catch (e) {
        if (e instanceof r.vI) return d.fail(e.message);
        throw e;
      }
    }
  }
  function c(e, t, n) {
    let i = [];
    for (let r = 0; r < e.childCount; r++) {
      let o = e.child(r);
      (o.content.size && (o = o.copy(c(o.content, t, o))),
        o.isInline && (o = t(o, n, r)),
        i.push(o));
    }
    return r.FK.fromArray(i);
  }
  class u extends l {
    constructor(e, t, n) {
      (super(), (this.from = e), (this.to = t), (this.mark = n));
    }
    apply(e) {
      let t = e.slice(this.from, this.to),
        n = e.resolve(this.from),
        i = n.node(n.sharedDepth(this.to)),
        o = new r.Ji(
          c(
            t.content,
            (e, t) =>
              e.isAtom && t.type.allowsMarkType(this.mark.type)
                ? e.mark(this.mark.addToSet(e.marks))
                : e,
            i,
          ),
          t.openStart,
          t.openEnd,
        );
      return d.fromReplace(e, this.from, this.to, o);
    }
    invert() {
      return new h(this.from, this.to, this.mark);
    }
    map(e) {
      let t = e.mapResult(this.from, 1),
        n = e.mapResult(this.to, -1);
      return (t.deleted && n.deleted) || t.pos >= n.pos ? null : new u(t.pos, n.pos, this.mark);
    }
    merge(e) {
      return e instanceof u && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from
        ? new u(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark)
        : null;
    }
    toJSON() {
      return { stepType: "addMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.from || "number" != typeof t.to)
        throw RangeError("Invalid input for AddMarkStep.fromJSON");
      return new u(t.from, t.to, e.markFromJSON(t.mark));
    }
  }
  l.jsonID("addMark", u);
  class h extends l {
    constructor(e, t, n) {
      (super(), (this.from = e), (this.to = t), (this.mark = n));
    }
    apply(e) {
      let t = e.slice(this.from, this.to),
        n = new r.Ji(
          c(t.content, (e) => e.mark(this.mark.removeFromSet(e.marks)), e),
          t.openStart,
          t.openEnd,
        );
      return d.fromReplace(e, this.from, this.to, n);
    }
    invert() {
      return new u(this.from, this.to, this.mark);
    }
    map(e) {
      let t = e.mapResult(this.from, 1),
        n = e.mapResult(this.to, -1);
      return (t.deleted && n.deleted) || t.pos >= n.pos ? null : new h(t.pos, n.pos, this.mark);
    }
    merge(e) {
      return e instanceof h && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from
        ? new h(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark)
        : null;
    }
    toJSON() {
      return { stepType: "removeMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.from || "number" != typeof t.to)
        throw RangeError("Invalid input for RemoveMarkStep.fromJSON");
      return new h(t.from, t.to, e.markFromJSON(t.mark));
    }
  }
  l.jsonID("removeMark", h);
  class p extends l {
    constructor(e, t) {
      (super(), (this.pos = e), (this.mark = t));
    }
    apply(e) {
      let t = e.nodeAt(this.pos);
      if (!t) return d.fail("No node at mark step's position");
      let n = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
      return d.fromReplace(e, this.pos, this.pos + 1, new r.Ji(r.FK.from(n), 0, +!t.isLeaf));
    }
    invert(e) {
      let t = e.nodeAt(this.pos);
      if (t) {
        let e = this.mark.addToSet(t.marks);
        if (e.length == t.marks.length) {
          for (let n = 0; n < t.marks.length; n++)
            if (!t.marks[n].isInSet(e)) return new p(this.pos, t.marks[n]);
          return new p(this.pos, this.mark);
        }
      }
      return new f(this.pos, this.mark);
    }
    map(e) {
      let t = e.mapResult(this.pos, 1);
      return t.deletedAfter ? null : new p(t.pos, this.mark);
    }
    toJSON() {
      return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.pos) throw RangeError("Invalid input for AddNodeMarkStep.fromJSON");
      return new p(t.pos, e.markFromJSON(t.mark));
    }
  }
  l.jsonID("addNodeMark", p);
  class f extends l {
    constructor(e, t) {
      (super(), (this.pos = e), (this.mark = t));
    }
    apply(e) {
      let t = e.nodeAt(this.pos);
      if (!t) return d.fail("No node at mark step's position");
      let n = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
      return d.fromReplace(e, this.pos, this.pos + 1, new r.Ji(r.FK.from(n), 0, +!t.isLeaf));
    }
    invert(e) {
      let t = e.nodeAt(this.pos);
      return t && this.mark.isInSet(t.marks) ? new p(this.pos, this.mark) : this;
    }
    map(e) {
      let t = e.mapResult(this.pos, 1);
      return t.deletedAfter ? null : new f(t.pos, this.mark);
    }
    toJSON() {
      return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.pos)
        throw RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
      return new f(t.pos, e.markFromJSON(t.mark));
    }
  }
  l.jsonID("removeNodeMark", f);
  class g extends l {
    constructor(e, t, n, r = !1) {
      (super(), (this.from = e), (this.to = t), (this.slice = n), (this.structure = r));
    }
    apply(e) {
      return this.structure && y(e, this.from, this.to)
        ? d.fail("Structure replace would overwrite content")
        : d.fromReplace(e, this.from, this.to, this.slice);
    }
    getMap() {
      return new o([this.from, this.to - this.from, this.slice.size]);
    }
    invert(e) {
      return new g(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
    }
    map(e) {
      let t = e.mapResult(this.to, -1),
        n = this.from == this.to && g.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
      return n.deletedAcross && t.deletedAcross
        ? null
        : new g(n.pos, Math.max(n.pos, t.pos), this.slice, this.structure);
    }
    merge(e) {
      if (!(e instanceof g) || e.structure || this.structure) return null;
      if (this.from + this.slice.size != e.from || this.slice.openEnd || e.slice.openStart)
        if (e.to != this.from || this.slice.openStart || e.slice.openEnd) return null;
        else {
          let t =
            this.slice.size + e.slice.size == 0
              ? r.Ji.empty
              : new r.Ji(
                  e.slice.content.append(this.slice.content),
                  e.slice.openStart,
                  this.slice.openEnd,
                );
          return new g(e.from, this.to, t, this.structure);
        }
      {
        let t =
          this.slice.size + e.slice.size == 0
            ? r.Ji.empty
            : new r.Ji(
                this.slice.content.append(e.slice.content),
                this.slice.openStart,
                e.slice.openEnd,
              );
        return new g(this.from, this.to + (e.to - e.from), t, this.structure);
      }
    }
    toJSON() {
      let e = { stepType: "replace", from: this.from, to: this.to };
      return (
        this.slice.size && (e.slice = this.slice.toJSON()),
        this.structure && (e.structure = !0),
        e
      );
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.from || "number" != typeof t.to)
        throw RangeError("Invalid input for ReplaceStep.fromJSON");
      return new g(t.from, t.to, r.Ji.fromJSON(e, t.slice), !!t.structure);
    }
  }
  ((g.MAP_BIAS = 1), l.jsonID("replace", g));
  class m extends l {
    constructor(e, t, n, r, i, o, s = !1) {
      (super(),
        (this.from = e),
        (this.to = t),
        (this.gapFrom = n),
        (this.gapTo = r),
        (this.slice = i),
        (this.insert = o),
        (this.structure = s));
    }
    apply(e) {
      if (this.structure && (y(e, this.from, this.gapFrom) || y(e, this.gapTo, this.to)))
        return d.fail("Structure gap-replace would overwrite content");
      let t = e.slice(this.gapFrom, this.gapTo);
      if (t.openStart || t.openEnd) return d.fail("Gap is not a flat range");
      let n = this.slice.insertAt(this.insert, t.content);
      return n ? d.fromReplace(e, this.from, this.to, n) : d.fail("Content does not fit in gap");
    }
    getMap() {
      return new o([
        this.from,
        this.gapFrom - this.from,
        this.insert,
        this.gapTo,
        this.to - this.gapTo,
        this.slice.size - this.insert,
      ]);
    }
    invert(e) {
      let t = this.gapTo - this.gapFrom;
      return new m(
        this.from,
        this.from + this.slice.size + t,
        this.from + this.insert,
        this.from + this.insert + t,
        e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from),
        this.gapFrom - this.from,
        this.structure,
      );
    }
    map(e) {
      let t = e.mapResult(this.from, 1),
        n = e.mapResult(this.to, -1),
        r = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1),
        i = this.to == this.gapTo ? n.pos : e.map(this.gapTo, 1);
      return (t.deletedAcross && n.deletedAcross) || r < t.pos || i > n.pos
        ? null
        : new m(t.pos, n.pos, r, i, this.slice, this.insert, this.structure);
    }
    toJSON() {
      let e = {
        stepType: "replaceAround",
        from: this.from,
        to: this.to,
        gapFrom: this.gapFrom,
        gapTo: this.gapTo,
        insert: this.insert,
      };
      return (
        this.slice.size && (e.slice = this.slice.toJSON()),
        this.structure && (e.structure = !0),
        e
      );
    }
    static fromJSON(e, t) {
      if (
        "number" != typeof t.from ||
        "number" != typeof t.to ||
        "number" != typeof t.gapFrom ||
        "number" != typeof t.gapTo ||
        "number" != typeof t.insert
      )
        throw RangeError("Invalid input for ReplaceAroundStep.fromJSON");
      return new m(
        t.from,
        t.to,
        t.gapFrom,
        t.gapTo,
        r.Ji.fromJSON(e, t.slice),
        t.insert,
        !!t.structure,
      );
    }
  }
  function y(e, t, n) {
    let r = e.resolve(t),
      i = n - t,
      o = r.depth;
    for (; i > 0 && o > 0 && r.indexAfter(o) == r.node(o).childCount; ) (o--, i--);
    if (i > 0) {
      let e = r.node(o).maybeChild(r.indexAfter(o));
      for (; i > 0; ) {
        if (!e || e.isLeaf) return !0;
        ((e = e.firstChild), i--);
      }
    }
    return !1;
  }
  function b(e, t, n, i = n.contentMatch, o = !0) {
    let s = e.doc.nodeAt(t),
      a = [],
      l = t + 1;
    for (let t = 0; t < s.childCount; t++) {
      let d = s.child(t),
        c = l + d.nodeSize,
        u = i.matchType(d.type);
      if (u) {
        i = u;
        for (let t = 0; t < d.marks.length; t++)
          n.allowsMarkType(d.marks[t].type) || e.step(new h(l, c, d.marks[t]));
        if (o && d.isText && "pre" != n.whitespace) {
          let e,
            t = /\r?\n|\r/g,
            i;
          for (; (e = t.exec(d.text)); )
            (i || (i = new r.Ji(r.FK.from(n.schema.text(" ", n.allowedMarks(d.marks))), 0, 0)),
              a.push(new g(l + e.index, l + e.index + e[0].length, i)));
        }
      } else a.push(new g(l, c, r.Ji.empty));
      l = c;
    }
    if (!i.validEnd) {
      let t = i.fillBefore(r.FK.empty, !0);
      e.replace(l, l, new r.Ji(t, 0, 0));
    }
    for (let t = a.length - 1; t >= 0; t--) e.step(a[t]);
  }
  function x(e) {
    let t = e.parent.content.cutByIndex(e.startIndex, e.endIndex);
    for (let n = e.depth, r = 0, i = 0; ; --n) {
      let o = e.$from.node(n),
        s = e.$from.index(n) + r,
        a = e.$to.indexAfter(n) - i;
      if (n < e.depth && o.canReplace(s, a, t)) return n;
      if (
        0 == n ||
        o.type.spec.isolating ||
        !((0 == s || o.canReplace(s, o.childCount)) && (a == o.childCount || o.canReplace(0, a)))
      )
        break;
      (s && (r = 1), a < o.childCount && (i = 1));
    }
    return null;
  }
  function v(e, t, n = null, r = e) {
    let i = (function (e, t) {
        let { parent: n, startIndex: r, endIndex: i } = e,
          o = n.contentMatchAt(r).findWrapping(t);
        if (!o) return null;
        let s = o.length ? o[0] : t;
        return n.canReplaceWith(r, i, s) ? o : null;
      })(e, t),
      o =
        i &&
        (function (e, t) {
          let { parent: n, startIndex: r, endIndex: i } = e,
            o = n.child(r),
            s = t.contentMatch.findWrapping(o.type);
          if (!s) return null;
          let a = (s.length ? s[s.length - 1] : t).contentMatch;
          for (let e = r; a && e < i; e++) a = a.matchType(n.child(e).type);
          return a && a.validEnd ? s : null;
        })(r, t);
    return o ? i.map(w).concat({ type: t, attrs: n }).concat(o.map(w)) : null;
  }
  function w(e) {
    return { type: e, attrs: null };
  }
  function S(e, t, n, r) {
    t.forEach((i, o) => {
      if (i.isText) {
        let s,
          a = /\r?\n|\r/g;
        for (; (s = a.exec(i.text)); ) {
          let i = e.mapping.slice(r).map(n + 1 + o + s.index);
          e.replaceWith(i, i + 1, t.type.schema.linebreakReplacement.create());
        }
      }
    });
  }
  function k(e, t, n, r) {
    t.forEach((i, o) => {
      if (i.type == i.type.schema.linebreakReplacement) {
        let i = e.mapping.slice(r).map(n + 1 + o);
        e.replaceWith(i, i + 1, t.type.schema.text("\n"));
      }
    });
  }
  function C(e, t, n = 1, r) {
    let i = e.resolve(t),
      o = i.depth - n,
      s = (r && r[r.length - 1]) || i.parent;
    if (
      o < 0 ||
      i.parent.type.spec.isolating ||
      !i.parent.canReplace(i.index(), i.parent.childCount) ||
      !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount))
    )
      return !1;
    for (let e = i.depth - 1, t = n - 2; e > o; e--, t--) {
      let n = i.node(e),
        o = i.index(e);
      if (n.type.spec.isolating) return !1;
      let s = n.content.cutByIndex(o, n.childCount),
        a = r && r[t + 1];
      a && (s = s.replaceChild(0, a.type.create(a.attrs)));
      let l = (r && r[t]) || n;
      if (!n.canReplace(o + 1, n.childCount) || !l.type.validContent(s)) return !1;
    }
    let a = i.indexAfter(o),
      l = r && r[0];
    return i.node(o).canReplaceWith(a, a, l ? l.type : i.node(o + 1).type);
  }
  function T(e, t) {
    let n = e.resolve(t),
      r = n.index();
    return P(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
  }
  function P(e, t) {
    return !!(
      e &&
      t &&
      !e.isLeaf &&
      (function (e, t) {
        t.content.size || e.type.compatibleContent(t.type);
        let n = e.contentMatchAt(e.childCount),
          { linebreakReplacement: r } = e.type.schema;
        for (let i = 0; i < t.childCount; i++) {
          let o = t.child(i),
            s = o.type == r ? e.type.schema.nodes.text : o.type;
          if (!(n = n.matchType(s)) || !e.type.allowsMarks(o.marks)) return !1;
        }
        return n.validEnd;
      })(e, t)
    );
  }
  function E(e, t, n = -1) {
    let r = e.resolve(t);
    for (let e = r.depth; ; e--) {
      let i,
        o,
        s = r.index(e);
      if (
        (e == r.depth
          ? ((i = r.nodeBefore), (o = r.nodeAfter))
          : n > 0
            ? ((i = r.node(e + 1)), s++, (o = r.node(e).maybeChild(s)))
            : ((i = r.node(e).maybeChild(s - 1)), (o = r.node(e + 1))),
        i && !i.isTextblock && P(i, o) && r.node(e).canReplace(s, s + 1))
      )
        return t;
      if (0 == e) break;
      t = n < 0 ? r.before(e) : r.after(e);
    }
  }
  function _(e, t, n) {
    let r = e.resolve(t);
    if (!n.content.size) return t;
    let i = n.content;
    for (let e = 0; e < n.openStart; e++) i = i.firstChild.content;
    for (let e = 1; e <= (0 == n.openStart && n.size ? 2 : 1); e++)
      for (let t = r.depth; t >= 0; t--) {
        let n = t == r.depth ? 0 : r.pos <= (r.start(t + 1) + r.end(t + 1)) / 2 ? -1 : 1,
          o = r.index(t) + +(n > 0),
          s = r.node(t),
          a = !1;
        if (1 == e) a = s.canReplace(o, o, i);
        else {
          let e = s.contentMatchAt(o).findWrapping(i.firstChild.type);
          a = e && s.canReplaceWith(o, o, e[0]);
        }
        if (a) return 0 == n ? r.pos : n < 0 ? r.before(t + 1) : r.after(t + 1);
      }
    return null;
  }
  function I(e, t, n = t, i = r.Ji.empty) {
    if (t == n && !i.size) return null;
    let o = e.resolve(t),
      s = e.resolve(n);
    return M(o, s, i) ? new g(t, n, i) : new A(o, s, i).fit();
  }
  function M(e, t, n) {
    return (
      !n.openStart &&
      !n.openEnd &&
      e.start() == t.start() &&
      e.parent.canReplace(e.index(), t.index(), n.content)
    );
  }
  l.jsonID("replaceAround", m);
  class A {
    constructor(e, t, n) {
      ((this.$from = e),
        (this.$to = t),
        (this.unplaced = n),
        (this.frontier = []),
        (this.placed = r.FK.empty));
      for (let t = 0; t <= e.depth; t++) {
        let n = e.node(t);
        this.frontier.push({ type: n.type, match: n.contentMatchAt(e.indexAfter(t)) });
      }
      for (let t = e.depth; t > 0; t--) this.placed = r.FK.from(e.node(t).copy(this.placed));
    }
    get depth() {
      return this.frontier.length - 1;
    }
    fit() {
      for (; this.unplaced.size; ) {
        let e = this.findFittable();
        e ? this.placeNodes(e) : this.openMore() || this.dropNode();
      }
      let e = this.mustMoveInline(),
        t = this.placed.size - this.depth - this.$from.depth,
        n = this.$from,
        i = this.close(e < 0 ? this.$to : n.doc.resolve(e));
      if (!i) return null;
      let o = this.placed,
        s = n.depth,
        a = i.depth;
      for (; s && a && 1 == o.childCount; ) ((o = o.firstChild.content), s--, a--);
      let l = new r.Ji(o, s, a);
      return e > -1
        ? new m(n.pos, e, this.$to.pos, this.$to.end(), l, t)
        : l.size || n.pos != this.$to.pos
          ? new g(n.pos, i.pos, l)
          : null;
    }
    findFittable() {
      let e = this.unplaced.openStart;
      for (let t = this.unplaced.content, n = 0, r = this.unplaced.openEnd; n < e; n++) {
        let i = t.firstChild;
        if ((t.childCount > 1 && (r = 0), i.type.spec.isolating && r <= n)) {
          e = n;
          break;
        }
        t = i.content;
      }
      for (let t = 1; t <= 2; t++)
        for (let n = 1 == t ? e : this.unplaced.openStart; n >= 0; n--) {
          let e = null,
            i = (
              n ? (e = z(this.unplaced.content, n - 1).firstChild).content : this.unplaced.content
            ).firstChild;
          for (let o = this.depth; o >= 0; o--) {
            let { type: s, match: a } = this.frontier[o],
              l,
              d = null;
            if (
              1 == t &&
              (i
                ? a.matchType(i.type) || (d = a.fillBefore(r.FK.from(i), !1))
                : e && s.compatibleContent(e.type))
            )
              return { sliceDepth: n, frontierDepth: o, parent: e, inject: d };
            if (2 == t && i && (l = a.findWrapping(i.type)))
              return { sliceDepth: n, frontierDepth: o, parent: e, wrap: l };
            if (e && a.matchType(e.type)) break;
          }
        }
    }
    openMore() {
      let { content: e, openStart: t, openEnd: n } = this.unplaced;
      return (
        !(D(e, -1) <= t) &&
        (this.unplaced.size > 1 && D(e, 1) > n && n++, (this.unplaced = new r.Ji(e, t + 1, n)), !0)
      );
    }
    dropNode() {
      let { content: e, openStart: t, openEnd: n } = this.unplaced,
        i = z(e, t);
      if (i.childCount <= 1 && t > 0) {
        let o = e.size - t <= t + i.size;
        this.unplaced = new r.Ji(j(e, t - 1, 1), t - 1, o ? t - 1 : n);
      } else this.unplaced = new r.Ji(j(e, t, 1), t, n);
    }
    placeNodes({ sliceDepth: e, frontierDepth: t, parent: n, inject: i, wrap: o }) {
      for (; this.depth > t; ) this.closeFrontierNode();
      if (o) for (let e = 0; e < o.length; e++) this.openFrontierNode(o[e]);
      let s = this.unplaced,
        a = n ? n.content : s.content,
        l = s.openStart - e,
        d = 0,
        c = [],
        { match: u, type: h } = this.frontier[t];
      if (i) {
        for (let e = 0; e < i.childCount; e++) c.push(i.child(e));
        u = u.matchFragment(i);
      }
      let p = a.size + e - (s.content.size - s.openEnd);
      for (; d < a.childCount; ) {
        let e = a.child(d),
          t = u.matchType(e.type);
        if (!t) break;
        (++d > 1 || 0 == l || e.content.size) &&
          ((u = t),
          c.push(
            (function e(t, n, i) {
              if (n <= 0) return t;
              let o = t.content;
              return (
                n > 1 &&
                  (o = o.replaceChild(0, e(o.firstChild, n - 1, 1 == o.childCount ? i - 1 : 0))),
                n > 0 &&
                  ((o = t.type.contentMatch.fillBefore(o).append(o)),
                  i <= 0 &&
                    (o = o.append(
                      t.type.contentMatch.matchFragment(o).fillBefore(r.FK.empty, !0),
                    ))),
                t.copy(o)
              );
            })(e.mark(h.allowedMarks(e.marks)), 1 == d ? l : 0, d == a.childCount ? p : -1),
          ));
      }
      let f = d == a.childCount;
      (f || (p = -1),
        (this.placed = O(this.placed, t, r.FK.from(c))),
        (this.frontier[t].match = u),
        f &&
          p < 0 &&
          n &&
          n.type == this.frontier[this.depth].type &&
          this.frontier.length > 1 &&
          this.closeFrontierNode());
      for (let e = 0, t = a; e < p; e++) {
        let e = t.lastChild;
        (this.frontier.push({ type: e.type, match: e.contentMatchAt(e.childCount) }),
          (t = e.content));
      }
      this.unplaced = f
        ? 0 == e
          ? r.Ji.empty
          : new r.Ji(j(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1)
        : new r.Ji(j(s.content, e, d), s.openStart, s.openEnd);
    }
    mustMoveInline() {
      if (!this.$to.parent.isTextblock) return -1;
      let e = this.frontier[this.depth],
        t;
      if (
        !e.type.isTextblock ||
        !L(this.$to, this.$to.depth, e.type, e.match, !1) ||
        (this.$to.depth == this.depth &&
          (t = this.findCloseLevel(this.$to)) &&
          t.depth == this.depth)
      )
        return -1;
      let { depth: n } = this.$to,
        r = this.$to.after(n);
      for (; n > 1 && r == this.$to.end(--n); ) ++r;
      return r;
    }
    findCloseLevel(e) {
      t: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
        let { match: n, type: r } = this.frontier[t],
          i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)),
          o = L(e, t, r, n, i);
        if (o) {
          for (let n = t - 1; n >= 0; n--) {
            let { match: t, type: r } = this.frontier[n],
              i = L(e, n, r, t, !0);
            if (!i || i.childCount) continue t;
          }
          return { depth: t, fit: o, move: i ? e.doc.resolve(e.after(t + 1)) : e };
        }
      }
    }
    close(e) {
      let t = this.findCloseLevel(e);
      if (!t) return null;
      for (; this.depth > t.depth; ) this.closeFrontierNode();
      (t.fit.childCount && (this.placed = O(this.placed, t.depth, t.fit)), (e = t.move));
      for (let n = t.depth + 1; n <= e.depth; n++) {
        let t = e.node(n),
          r = t.type.contentMatch.fillBefore(t.content, !0, e.index(n));
        this.openFrontierNode(t.type, t.attrs, r);
      }
      return e;
    }
    openFrontierNode(e, t = null, n) {
      let i = this.frontier[this.depth];
      ((i.match = i.match.matchType(e)),
        (this.placed = O(this.placed, this.depth, r.FK.from(e.create(t, n)))),
        this.frontier.push({ type: e, match: e.contentMatch }));
    }
    closeFrontierNode() {
      let e = this.frontier.pop().match.fillBefore(r.FK.empty, !0);
      e.childCount && (this.placed = O(this.placed, this.frontier.length, e));
    }
  }
  function j(e, t, n) {
    return 0 == t
      ? e.cutByIndex(n, e.childCount)
      : e.replaceChild(0, e.firstChild.copy(j(e.firstChild.content, t - 1, n)));
  }
  function O(e, t, n) {
    return 0 == t
      ? e.append(n)
      : e.replaceChild(e.childCount - 1, e.lastChild.copy(O(e.lastChild.content, t - 1, n)));
  }
  function z(e, t) {
    for (let n = 0; n < t; n++) e = e.firstChild.content;
    return e;
  }
  function L(e, t, n, r, i) {
    let o = e.node(t),
      s = i ? e.indexAfter(t) : e.index(t);
    if (s == o.childCount && !n.compatibleContent(o.type)) return null;
    let a = r.fillBefore(o.content, !0, s);
    return a &&
      !(function (e, t, n) {
        for (let r = n; r < t.childCount; r++) if (!e.allowsMarks(t.child(r).marks)) return !0;
        return !1;
      })(n, o.content, s)
      ? a
      : null;
  }
  function D(e, t) {
    for (let n = 0; ; n++) {
      let r = t < 0 ? e.firstChild : e.lastChild;
      if (!r || r.isAtom) return n;
      e = r.content;
    }
  }
  function $(e, t) {
    let n = [],
      r = Math.min(e.depth, t.depth);
    for (let i = r; i >= 0; i--) {
      let r = e.start(i);
      if (
        r < e.pos - (e.depth - i) ||
        t.end(i) > t.pos + (t.depth - i) ||
        e.node(i).type.spec.isolating ||
        t.node(i).type.spec.isolating
      )
        break;
      (r == t.start(i) ||
        (i == e.depth &&
          i == t.depth &&
          e.parent.inlineContent &&
          t.parent.inlineContent &&
          i &&
          t.start(i - 1) == r - 1)) &&
        n.push(i);
    }
    return n;
  }
  class F extends l {
    constructor(e, t, n) {
      (super(), (this.pos = e), (this.attr = t), (this.value = n));
    }
    apply(e) {
      let t = e.nodeAt(this.pos);
      if (!t) return d.fail("No node at attribute step's position");
      let n = Object.create(null);
      for (let e in t.attrs) n[e] = t.attrs[e];
      n[this.attr] = this.value;
      let i = t.type.create(n, null, t.marks);
      return d.fromReplace(e, this.pos, this.pos + 1, new r.Ji(r.FK.from(i), 0, +!t.isLeaf));
    }
    getMap() {
      return o.empty;
    }
    invert(e) {
      return new F(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
    }
    map(e) {
      let t = e.mapResult(this.pos, 1);
      return t.deletedAfter ? null : new F(t.pos, this.attr, this.value);
    }
    toJSON() {
      return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
    }
    static fromJSON(e, t) {
      if ("number" != typeof t.pos || "string" != typeof t.attr)
        throw RangeError("Invalid input for AttrStep.fromJSON");
      return new F(t.pos, t.attr, t.value);
    }
  }
  l.jsonID("attr", F);
  class R extends l {
    constructor(e, t) {
      (super(), (this.attr = e), (this.value = t));
    }
    apply(e) {
      let t = Object.create(null);
      for (let n in e.attrs) t[n] = e.attrs[n];
      t[this.attr] = this.value;
      let n = e.type.create(t, e.content, e.marks);
      return d.ok(n);
    }
    getMap() {
      return o.empty;
    }
    invert(e) {
      return new R(this.attr, e.attrs[this.attr]);
    }
    map(e) {
      return this;
    }
    toJSON() {
      return { stepType: "docAttr", attr: this.attr, value: this.value };
    }
    static fromJSON(e, t) {
      if ("string" != typeof t.attr) throw RangeError("Invalid input for DocAttrStep.fromJSON");
      return new R(t.attr, t.value);
    }
  }
  l.jsonID("docAttr", R);
  let N = class extends Error {};
  (((N = function e(t) {
    let n = Error.call(this, t);
    return ((n.__proto__ = e.prototype), n);
  }).prototype = Object.create(Error.prototype)),
    (N.prototype.constructor = N),
    (N.prototype.name = "TransformError"));
  class B {
    constructor(e) {
      ((this.doc = e), (this.steps = []), (this.docs = []), (this.mapping = new s()));
    }
    get before() {
      return this.docs.length ? this.docs[0] : this.doc;
    }
    step(e) {
      let t = this.maybeStep(e);
      if (t.failed) throw new N(t.failed);
      return this;
    }
    maybeStep(e) {
      let t = e.apply(this.doc);
      return (t.failed || this.addStep(e, t.doc), t);
    }
    get docChanged() {
      return this.steps.length > 0;
    }
    changedRange() {
      let e = 1e9,
        t = -1e9;
      for (let n = 0; n < this.mapping.maps.length; n++) {
        let r = this.mapping.maps[n];
        (n && ((e = r.map(e, 1)), (t = r.map(t, -1))),
          r.forEach((n, r, i, o) => {
            ((e = Math.min(e, i)), (t = Math.max(t, o)));
          }));
      }
      return 1e9 == e ? null : { from: e, to: t };
    }
    addStep(e, t) {
      (this.docs.push(this.doc),
        this.steps.push(e),
        this.mapping.appendMap(e.getMap()),
        (this.doc = t));
    }
    replace(e, t = e, n = r.Ji.empty) {
      let i = I(this.doc, e, t, n);
      return (i && this.step(i), this);
    }
    replaceWith(e, t, n) {
      return this.replace(e, t, new r.Ji(r.FK.from(n), 0, 0));
    }
    delete(e, t) {
      return this.replace(e, t, r.Ji.empty);
    }
    insert(e, t) {
      return this.replaceWith(e, e, t);
    }
    replaceRange(e, t, n) {
      return (
        !(function (e, t, n, i) {
          if (!i.size) return e.deleteRange(t, n);
          let o = e.doc.resolve(t),
            s = e.doc.resolve(n);
          if (M(o, s, i)) return e.step(new g(t, n, i));
          let a = $(o, s);
          0 == a[a.length - 1] && a.pop();
          let l = -(o.depth + 1);
          a.unshift(l);
          for (let e = o.depth, t = o.pos - 1; e > 0; e--, t--) {
            let n = o.node(e).type.spec;
            if (n.defining || n.definingAsContext || n.isolating) break;
            a.indexOf(e) > -1 ? (l = e) : o.before(e) == t && a.splice(1, 0, -e);
          }
          let d = a.indexOf(l),
            c = [],
            u = i.openStart;
          for (let e = i.content, t = 0; ; t++) {
            let n = e.firstChild;
            if ((c.push(n), t == i.openStart)) break;
            e = n.content;
          }
          for (let e = u - 1; e >= 0; e--) {
            var h;
            let t = c[e],
              n = (h = t.type).spec.defining || h.spec.definingForContent;
            if (n && !t.sameMarkup(o.node(Math.abs(l) - 1))) u = e;
            else if (n || !t.type.isTextblock) break;
          }
          for (let t = i.openStart; t >= 0; t--) {
            let l = (t + u + 1) % (i.openStart + 1),
              h = c[l];
            if (h)
              for (let t = 0; t < a.length; t++) {
                let c = a[(t + d) % a.length],
                  u = !0;
                c < 0 && ((u = !1), (c = -c));
                let p = o.node(c - 1),
                  f = o.index(c - 1);
                if (p.canReplaceWith(f, f, h.type, h.marks))
                  return e.replace(
                    o.before(c),
                    u ? s.after(c) : n,
                    new r.Ji(
                      (function e(t, n, i, o, s) {
                        if (n < i) {
                          let r = t.firstChild;
                          t = t.replaceChild(0, r.copy(e(r.content, n + 1, i, o, r)));
                        }
                        if (n > o) {
                          let e = s.contentMatchAt(0),
                            n = e.fillBefore(t).append(t);
                          t = n.append(e.matchFragment(n).fillBefore(r.FK.empty, !0));
                        }
                        return t;
                      })(i.content, 0, i.openStart, l),
                      l,
                      i.openEnd,
                    ),
                  );
              }
          }
          let p = e.steps.length;
          for (let r = a.length - 1; r >= 0 && (e.replace(t, n, i), !(e.steps.length > p)); r--) {
            let e = a[r];
            e < 0 || ((t = o.before(e)), (n = s.after(e)));
          }
        })(this, e, t, n),
        this
      );
    }
    replaceRangeWith(e, t, n) {
      var i = e,
        o = t;
      if (!n.isInline && i == o && this.doc.resolve(i).parent.content.size) {
        let e = (function (e, t, n) {
          let r = e.resolve(t);
          if (r.parent.canReplaceWith(r.index(), r.index(), n)) return t;
          if (0 == r.parentOffset)
            for (let e = r.depth - 1; e >= 0; e--) {
              let t = r.index(e);
              if (r.node(e).canReplaceWith(t, t, n)) return r.before(e + 1);
              if (t > 0) return null;
            }
          if (r.parentOffset == r.parent.content.size)
            for (let e = r.depth - 1; e >= 0; e--) {
              let t = r.indexAfter(e);
              if (r.node(e).canReplaceWith(t, t, n)) return r.after(e + 1);
              if (t < r.node(e).childCount) break;
            }
          return null;
        })(this.doc, i, n.type);
        null != e && (i = o = e);
      }
      return (this.replaceRange(i, o, new r.Ji(r.FK.from(n), 0, 0)), this);
    }
    deleteRange(e, t) {
      return (
        !(function (e, t, n) {
          let r = e.doc.resolve(t),
            i = e.doc.resolve(n);
          if (
            r.parent.isTextblock &&
            i.parent.isTextblock &&
            r.start() != i.start() &&
            0 == r.parentOffset &&
            0 == i.parentOffset
          ) {
            let o = r.sharedDepth(n),
              s = !1;
            for (let e = r.depth; e > o; e--) r.node(e).type.spec.isolating && (s = !0);
            for (let e = i.depth; e > o; e--) i.node(e).type.spec.isolating && (s = !0);
            if (!s) {
              for (let e = r.depth; e > 0 && t == r.start(e); e--) t = r.before(e);
              for (let e = i.depth; e > 0 && n == i.start(e); e--) n = i.before(e);
              ((r = e.doc.resolve(t)), (i = e.doc.resolve(n)));
            }
          }
          let o = $(r, i);
          for (let t = 0; t < o.length; t++) {
            let n = o[t],
              s = t == o.length - 1;
            if ((s && 0 == n) || r.node(n).type.contentMatch.validEnd)
              return e.delete(r.start(n), i.end(n));
            if (n > 0 && (s || r.node(n - 1).canReplace(r.index(n - 1), i.indexAfter(n - 1))))
              return e.delete(r.before(n), i.after(n));
          }
          for (let o = 1; o <= r.depth && o <= i.depth; o++)
            if (
              t - r.start(o) == r.depth - o &&
              n > r.end(o) &&
              i.end(o) - n != i.depth - o &&
              r.start(o - 1) == i.start(o - 1) &&
              r.node(o - 1).canReplace(r.index(o - 1), i.index(o - 1))
            )
              return e.delete(r.before(o), n);
          e.delete(t, n);
        })(this, e, t),
        this
      );
    }
    lift(e, t) {
      return (
        !(function (e, t, n) {
          let { $from: i, $to: o, depth: s } = t,
            a = i.before(s + 1),
            l = o.after(s + 1),
            d = a,
            c = l,
            u = r.FK.empty,
            h = 0;
          for (let e = s, t = !1; e > n; e--)
            t || i.index(e) > 0 ? ((t = !0), (u = r.FK.from(i.node(e).copy(u))), h++) : d--;
          let p = r.FK.empty,
            f = 0;
          for (let e = s, t = !1; e > n; e--)
            t || o.after(e + 1) < o.end(e)
              ? ((t = !0), (p = r.FK.from(o.node(e).copy(p))), f++)
              : c++;
          e.step(new m(d, c, a, l, new r.Ji(u.append(p), h, f), u.size - h, !0));
        })(this, e, t),
        this
      );
    }
    join(e, t = 1) {
      return (
        !(function (e, t, n) {
          let i = null,
            { linebreakReplacement: o } = e.doc.type.schema,
            s = e.doc.resolve(t - n),
            a = s.node().type;
          if (o && a.inlineContent) {
            let e = "pre" == a.whitespace,
              t = !!a.contentMatch.matchType(o);
            e && !t ? (i = !1) : !e && t && (i = !0);
          }
          let l = e.steps.length;
          if (!1 === i) {
            let r = e.doc.resolve(t + n);
            k(e, r.node(), r.before(), l);
          }
          a.inlineContent && b(e, t + n - 1, a, s.node().contentMatchAt(s.index()), null == i);
          let d = e.mapping.slice(l),
            c = d.map(t - n);
          if ((e.step(new g(c, d.map(t + n, -1), r.Ji.empty, !0)), !0 === i)) {
            let t = e.doc.resolve(c);
            S(e, t.node(), t.before(), e.steps.length);
          }
        })(this, e, t),
        this
      );
    }
    wrap(e, t) {
      return (
        !(function (e, t, n) {
          let i = r.FK.empty;
          for (let e = n.length - 1; e >= 0; e--) {
            if (i.size) {
              let t = n[e].type.contentMatch.matchFragment(i);
              if (!t || !t.validEnd)
                throw RangeError(
                  "Wrapper type given to Transform.wrap does not form valid content of its parent wrapper",
                );
            }
            i = r.FK.from(n[e].type.create(n[e].attrs, i));
          }
          let o = t.start,
            s = t.end;
          e.step(new m(o, s, o, s, new r.Ji(i, 0, 0), n.length, !0));
        })(this, e, t),
        this
      );
    }
    setBlockType(e, t = e, n, i = null) {
      var o = this;
      if (!n.isTextblock) throw RangeError("Type given to setBlockType should be a textblock");
      let s = o.steps.length;
      return (
        o.doc.nodesBetween(e, t, (e, t) => {
          var a, l, d;
          let c,
            u,
            h = "function" == typeof i ? i(e) : i;
          if (
            e.isTextblock &&
            !e.hasMarkup(n, h) &&
            ((a = o.doc),
            (l = o.mapping.slice(s).map(t)),
            (d = n),
            (u = (c = a.resolve(l)).index()),
            c.parent.canReplaceWith(u, u + 1, d))
          ) {
            let i = null;
            if (n.schema.linebreakReplacement) {
              let e = "pre" == n.whitespace,
                t = !!n.contentMatch.matchType(n.schema.linebreakReplacement);
              e && !t ? (i = !1) : !e && t && (i = !0);
            }
            (!1 === i && k(o, e, t, s), b(o, o.mapping.slice(s).map(t, 1), n, void 0, null === i));
            let a = o.mapping.slice(s),
              l = a.map(t, 1),
              d = a.map(t + e.nodeSize, 1);
            return (
              o.step(
                new m(
                  l,
                  d,
                  l + 1,
                  d - 1,
                  new r.Ji(r.FK.from(n.create(h, null, e.marks)), 0, 0),
                  1,
                  !0,
                ),
              ),
              !0 === i && S(o, e, t, s),
              !1
            );
          }
        }),
        this
      );
    }
    setNodeMarkup(e, t, n = null, i) {
      return (
        !(function (e, t, n, i, o) {
          let s = e.doc.nodeAt(t);
          if (!s) throw RangeError("No node at given position");
          n || (n = s.type);
          let a = n.create(i, null, o || s.marks);
          if (s.isLeaf) return e.replaceWith(t, t + s.nodeSize, a);
          if (!n.validContent(s.content))
            throw RangeError("Invalid content for node type " + n.name);
          e.step(
            new m(
              t,
              t + s.nodeSize,
              t + 1,
              t + s.nodeSize - 1,
              new r.Ji(r.FK.from(a), 0, 0),
              1,
              !0,
            ),
          );
        })(this, e, t, n, i),
        this
      );
    }
    setNodeAttribute(e, t, n) {
      return (this.step(new F(e, t, n)), this);
    }
    setDocAttribute(e, t) {
      return (this.step(new R(e, t)), this);
    }
    addNodeMark(e, t) {
      return (this.step(new p(e, t)), this);
    }
    removeNodeMark(e, t) {
      let n = this.doc.nodeAt(e);
      if (!n) throw RangeError("No node at position " + e);
      if (t instanceof r.CU) t.isInSet(n.marks) && this.step(new f(e, t));
      else {
        let r = n.marks,
          i,
          o = [];
        for (; (i = t.isInSet(r)); ) (o.push(new f(e, i)), (r = i.removeFromSet(r)));
        for (let e = o.length - 1; e >= 0; e--) this.step(o[e]);
      }
      return this;
    }
    split(e, t = 1, n) {
      return (
        !(function (e, t, n = 1, i) {
          let o = e.doc.resolve(t),
            s = r.FK.empty,
            a = r.FK.empty;
          for (let e = o.depth, t = o.depth - n, l = n - 1; e > t; e--, l--) {
            s = r.FK.from(o.node(e).copy(s));
            let t = i && i[l];
            a = r.FK.from(t ? t.type.create(t.attrs, a) : o.node(e).copy(a));
          }
          e.step(new g(t, t, new r.Ji(s.append(a), n, n), !0));
        })(this, e, t, n),
        this
      );
    }
    addMark(e, t, n) {
      var r;
      let i, o, s, a;
      return (
        (r = this),
        (s = []),
        (a = []),
        r.doc.nodesBetween(e, t, (r, l, d) => {
          if (!r.isInline) return;
          let c = r.marks;
          if (!n.isInSet(c) && d.type.allowsMarkType(n.type)) {
            let d = Math.max(l, e),
              p = Math.min(l + r.nodeSize, t),
              f = n.addToSet(c);
            for (let e = 0; e < c.length; e++)
              c[e].isInSet(f) ||
                (i && i.to == d && i.mark.eq(c[e]) ? (i.to = p) : s.push((i = new h(d, p, c[e]))));
            o && o.to == d ? (o.to = p) : a.push((o = new u(d, p, n)));
          }
        }),
        s.forEach((e) => r.step(e)),
        a.forEach((e) => r.step(e)),
        this
      );
    }
    removeMark(e, t, n) {
      var i;
      let o, s;
      return (
        (i = this),
        (o = []),
        (s = 0),
        i.doc.nodesBetween(e, t, (i, a) => {
          if (!i.isInline) return;
          s++;
          let l = null;
          if (n instanceof r.sX) {
            let e = i.marks,
              t;
            for (; (t = n.isInSet(e)); ) ((l || (l = [])).push(t), (e = t.removeFromSet(e)));
          } else n ? n.isInSet(i.marks) && (l = [n]) : (l = i.marks);
          if (l && l.length) {
            let n = Math.min(a + i.nodeSize, t);
            for (let t = 0; t < l.length; t++) {
              let r = l[t],
                i;
              for (let e = 0; e < o.length; e++) {
                let t = o[e];
                t.step == s - 1 && r.eq(o[e].style) && (i = t);
              }
              i
                ? ((i.to = n), (i.step = s))
                : o.push({ style: r, from: Math.max(a, e), to: n, step: s });
            }
          }
        }),
        o.forEach((e) => i.step(new h(e.from, e.to, e.style))),
        this
      );
    }
    clearIncompatible(e, t, n) {
      return (b(this, e, t, n), this);
    }
  }
};
export default factory;
