// Webpack 6793 · Flow engine: ReactFlowProvider/SvelteFlowProvider strings
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    Do: () => f,
    WZ: () => u,
    TG: () => g,
    ny: () => h,
    yX: () => m,
    xN: () => y,
    Qc: () => p,
    I$: () => nK,
    aQ: () => nJ,
    di: () => nZ,
    kO: () => n4,
    ET: () => ro,
    zh: () => n8,
    V8: () => n7,
    rN: () => nx,
    bi: () => nD,
    _s: () => t7,
    _7: () => tN,
    aE: () => tz,
    kr: () => tJ,
    Hm: () => nM,
    tM: () => tk,
    tn: () => tS,
    xc: () => tv,
    us: () => t8,
    IO: () => tO,
    e_: () => nu,
    Fp: () => nf,
    Mi: () => tK,
    HF: () => nn,
    Eo: () => ni,
    b5: () => nT,
    Tq: () => tL,
    qX: () => nm,
    q1: () => nd,
    M_: () => nE,
    oj: () => no,
    aZ: () => tA,
    aW: () => nI,
    uD: () => t6,
    Jo: () => tM,
    U$: () => tj,
    X6: () => tX,
    oN: () => nk,
    ah: () => nv,
    R4: () => t2,
    WQ: () => nt,
    r8: () => nR,
    ZO: () => tw,
    bK: () => tC,
    b$: () => tP,
    uj: () => ny,
    v5: () => na,
    Ue: () => t5,
    Er: () => nl,
    oB: () => tE,
    kf: () => tG,
    mW: () => tq,
    Q6: () => ne,
    QE: () => t4,
    kM: () => tW,
    No: () => nB,
    Ff: () => tQ,
    zj: () => t0,
    s_: () => tZ,
    vS: () => nz,
    qn: () => nU,
    uL: () => nN,
    YN: () => t9,
  });
  var r,
    i,
    o,
    s,
    a,
    l,
    d,
    c,
    u,
    h,
    p,
    f,
    g,
    m,
    y,
    b = { value: () => {} };
  function x() {
    for (var e, t = 0, n = arguments.length, r = {}; t < n; ++t) {
      if (!(e = arguments[t] + "") || e in r || /[\s.]/.test(e)) throw Error("illegal type: " + e);
      r[e] = [];
    }
    return new v(r);
  }
  function v(e) {
    this._ = e;
  }
  function w(e, t, n) {
    for (var r = 0, i = e.length; r < i; ++r)
      if (e[r].name === t) {
        ((e[r] = b), (e = e.slice(0, r).concat(e.slice(r + 1))));
        break;
      }
    return (null != n && e.push({ name: t, value: n }), e);
  }
  function S() {}
  function k(e) {
    return null == e
      ? S
      : function () {
          return this.querySelector(e);
        };
  }
  function C() {
    return [];
  }
  function T(e) {
    return null == e
      ? C
      : function () {
          return this.querySelectorAll(e);
        };
  }
  function P(e) {
    return function () {
      return this.matches(e);
    };
  }
  function E(e) {
    return function (t) {
      return t.matches(e);
    };
  }
  v.prototype = x.prototype = {
    constructor: v,
    on: function (e, t) {
      var n,
        r = this._,
        i = (e + "")
          .trim()
          .split(/^|\s+/)
          .map(function (e) {
            var t = "",
              n = e.indexOf(".");
            if ((n >= 0 && ((t = e.slice(n + 1)), (e = e.slice(0, n))), e && !r.hasOwnProperty(e)))
              throw Error("unknown type: " + e);
            return { type: e, name: t };
          }),
        o = -1,
        s = i.length;
      if (arguments.length < 2) {
        for (; ++o < s; )
          if (
            (n = (e = i[o]).type) &&
            (n = (function (e, t) {
              for (var n, r = 0, i = e.length; r < i; ++r)
                if ((n = e[r]).name === t) return n.value;
            })(r[n], e.name))
          )
            return n;
        return;
      }
      if (null != t && "function" != typeof t) throw Error("invalid callback: " + t);
      for (; ++o < s; )
        if ((n = (e = i[o]).type)) r[n] = w(r[n], e.name, t);
        else if (null == t) for (n in r) r[n] = w(r[n], e.name, null);
      return this;
    },
    copy: function () {
      var e = {},
        t = this._;
      for (var n in t) e[n] = t[n].slice();
      return new v(e);
    },
    call: function (e, t) {
      if ((n = arguments.length - 2) > 0)
        for (var n, r, i = Array(n), o = 0; o < n; ++o) i[o] = arguments[o + 2];
      if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
      for (r = this._[e], o = 0, n = r.length; o < n; ++o) r[o].value.apply(t, i);
    },
    apply: function (e, t, n) {
      if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
      for (var r = this._[e], i = 0, o = r.length; i < o; ++i) r[i].value.apply(t, n);
    },
  };
  var _ = Array.prototype.find;
  function I() {
    return this.firstElementChild;
  }
  var M = Array.prototype.filter;
  function A() {
    return Array.from(this.children);
  }
  function j(e) {
    return Array(e.length);
  }
  function O(e, t) {
    ((this.ownerDocument = e.ownerDocument),
      (this.namespaceURI = e.namespaceURI),
      (this._next = null),
      (this._parent = e),
      (this.__data__ = t));
  }
  function z(e, t, n, r, i, o) {
    for (var s, a = 0, l = t.length, d = o.length; a < d; ++a)
      (s = t[a]) ? ((s.__data__ = o[a]), (r[a] = s)) : (n[a] = new O(e, o[a]));
    for (; a < l; ++a) (s = t[a]) && (i[a] = s);
  }
  function L(e, t, n, r, i, o, s) {
    var a,
      l,
      d,
      c = new Map(),
      u = t.length,
      h = o.length,
      p = Array(u);
    for (a = 0; a < u; ++a)
      (l = t[a]) &&
        ((p[a] = d = s.call(l, l.__data__, a, t) + ""), c.has(d) ? (i[a] = l) : c.set(d, l));
    for (a = 0; a < h; ++a)
      ((d = s.call(e, o[a], a, o) + ""),
        (l = c.get(d)) ? ((r[a] = l), (l.__data__ = o[a]), c.delete(d)) : (n[a] = new O(e, o[a])));
    for (a = 0; a < u; ++a) (l = t[a]) && c.get(p[a]) === l && (i[a] = l);
  }
  function D(e) {
    return e.__data__;
  }
  function $(e, t) {
    return e < t ? -1 : e > t ? 1 : e >= t ? 0 : 0 / 0;
  }
  O.prototype = {
    constructor: O,
    appendChild: function (e) {
      return this._parent.insertBefore(e, this._next);
    },
    insertBefore: function (e, t) {
      return this._parent.insertBefore(e, t);
    },
    querySelector: function (e) {
      return this._parent.querySelector(e);
    },
    querySelectorAll: function (e) {
      return this._parent.querySelectorAll(e);
    },
  };
  var F = "http://www.w3.org/1999/xhtml";
  let R = {
    svg: "http://www.w3.org/2000/svg",
    xhtml: F,
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/",
  };
  function N(e) {
    var t = (e += ""),
      n = t.indexOf(":");
    return (
      n >= 0 && "xmlns" !== (t = e.slice(0, n)) && (e = e.slice(n + 1)),
      R.hasOwnProperty(t) ? { space: R[t], local: e } : e
    );
  }
  function B(e) {
    return (e.ownerDocument && e.ownerDocument.defaultView) || (e.document && e) || e.defaultView;
  }
  function H(e, t) {
    return e.style.getPropertyValue(t) || B(e).getComputedStyle(e, null).getPropertyValue(t);
  }
  function U(e) {
    return e.trim().split(/^|\s+/);
  }
  function W(e) {
    return e.classList || new Y(e);
  }
  function Y(e) {
    ((this._node = e), (this._names = U(e.getAttribute("class") || "")));
  }
  function K(e, t) {
    for (var n = W(e), r = -1, i = t.length; ++r < i; ) n.add(t[r]);
  }
  function V(e, t) {
    for (var n = W(e), r = -1, i = t.length; ++r < i; ) n.remove(t[r]);
  }
  function X() {
    this.textContent = "";
  }
  function q() {
    this.innerHTML = "";
  }
  function G() {
    this.nextSibling && this.parentNode.appendChild(this);
  }
  function J() {
    this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
  }
  function Z(e) {
    var t = N(e);
    return (
      t.local
        ? function (e) {
            return function () {
              return this.ownerDocument.createElementNS(e.space, e.local);
            };
          }
        : function (e) {
            return function () {
              var t = this.ownerDocument,
                n = this.namespaceURI;
              return n === F && t.documentElement.namespaceURI === F
                ? t.createElement(e)
                : t.createElementNS(n, e);
            };
          }
    )(t);
  }
  function Q() {
    return null;
  }
  function ee() {
    var e = this.parentNode;
    e && e.removeChild(this);
  }
  function et() {
    var e = this.cloneNode(!1),
      t = this.parentNode;
    return t ? t.insertBefore(e, this.nextSibling) : e;
  }
  function en() {
    var e = this.cloneNode(!0),
      t = this.parentNode;
    return t ? t.insertBefore(e, this.nextSibling) : e;
  }
  function er(e) {
    return function () {
      var t = this.__on;
      if (t) {
        for (var n, r = 0, i = -1, o = t.length; r < o; ++r)
          ((n = t[r]), (e.type && n.type !== e.type) || n.name !== e.name)
            ? (t[++i] = n)
            : this.removeEventListener(n.type, n.listener, n.options);
        ++i ? (t.length = i) : delete this.__on;
      }
    };
  }
  function ei(e, t, n) {
    return function () {
      var r,
        i = this.__on,
        o = function (e) {
          t.call(this, e, this.__data__);
        };
      if (i) {
        for (var s = 0, a = i.length; s < a; ++s)
          if ((r = i[s]).type === e.type && r.name === e.name) {
            (this.removeEventListener(r.type, r.listener, r.options),
              this.addEventListener(r.type, (r.listener = o), (r.options = n)),
              (r.value = t));
            return;
          }
      }
      (this.addEventListener(e.type, o, n),
        (r = { type: e.type, name: e.name, value: t, listener: o, options: n }),
        i ? i.push(r) : (this.__on = [r]));
    };
  }
  function eo(e, t, n) {
    var r = B(e),
      i = r.CustomEvent;
    ("function" == typeof i
      ? (i = new i(t, n))
      : ((i = r.document.createEvent("Event")),
        n
          ? (i.initEvent(t, n.bubbles, n.cancelable), (i.detail = n.detail))
          : i.initEvent(t, !1, !1)),
      e.dispatchEvent(i));
  }
  Y.prototype = {
    add: function (e) {
      0 > this._names.indexOf(e) &&
        (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
    },
    remove: function (e) {
      var t = this._names.indexOf(e);
      t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
    },
    contains: function (e) {
      return this._names.indexOf(e) >= 0;
    },
  };
  var es = [null];
  function ea(e, t) {
    ((this._groups = e), (this._parents = t));
  }
  function el() {
    return new ea([[document.documentElement]], es);
  }
  function ed(e) {
    return "string" == typeof e
      ? new ea([[document.querySelector(e)]], [document.documentElement])
      : new ea([[e]], es);
  }
  function ec(e, t) {
    if (
      ((e = (function (e) {
        let t;
        for (; (t = e.sourceEvent); ) e = t;
        return e;
      })(e)),
      void 0 === t && (t = e.currentTarget),
      t)
    ) {
      var n = t.ownerSVGElement || t;
      if (n.createSVGPoint) {
        var r = n.createSVGPoint();
        return (
          (r.x = e.clientX),
          (r.y = e.clientY),
          [(r = r.matrixTransform(t.getScreenCTM().inverse())).x, r.y]
        );
      }
      if (t.getBoundingClientRect) {
        var i = t.getBoundingClientRect();
        return [e.clientX - i.left - t.clientLeft, e.clientY - i.top - t.clientTop];
      }
    }
    return [e.pageX, e.pageY];
  }
  ea.prototype = el.prototype = {
    constructor: ea,
    select: function (e) {
      "function" != typeof e && (e = k(e));
      for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
        for (var o, s, a = t[i], l = a.length, d = (r[i] = Array(l)), c = 0; c < l; ++c)
          (o = a[c]) &&
            (s = e.call(o, o.__data__, c, a)) &&
            ("__data__" in o && (s.__data__ = o.__data__), (d[c] = s));
      return new ea(r, this._parents);
    },
    selectAll: function (e) {
      if ("function" == typeof e) {
        var t;
        ((t = e),
          (e = function () {
            var e;
            return (
              (e = t.apply(this, arguments)),
              null == e ? [] : Array.isArray(e) ? e : Array.from(e)
            );
          }));
      } else e = T(e);
      for (var n = this._groups, r = n.length, i = [], o = [], s = 0; s < r; ++s)
        for (var a, l = n[s], d = l.length, c = 0; c < d; ++c)
          (a = l[c]) && (i.push(e.call(a, a.__data__, c, l)), o.push(a));
      return new ea(i, o);
    },
    selectChild: function (e) {
      var t;
      return this.select(
        null == e
          ? I
          : ((t = "function" == typeof e ? e : E(e)),
            function () {
              return _.call(this.children, t);
            }),
      );
    },
    selectChildren: function (e) {
      var t;
      return this.selectAll(
        null == e
          ? A
          : ((t = "function" == typeof e ? e : E(e)),
            function () {
              return M.call(this.children, t);
            }),
      );
    },
    filter: function (e) {
      "function" != typeof e && (e = P(e));
      for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
        for (var o, s = t[i], a = s.length, l = (r[i] = []), d = 0; d < a; ++d)
          (o = s[d]) && e.call(o, o.__data__, d, s) && l.push(o);
      return new ea(r, this._parents);
    },
    data: function (e, t) {
      if (!arguments.length) return Array.from(this, D);
      var n = t ? L : z,
        r = this._parents,
        i = this._groups;
      "function" != typeof e &&
        ((b = e),
        (e = function () {
          return b;
        }));
      for (var o = i.length, s = Array(o), a = Array(o), l = Array(o), d = 0; d < o; ++d) {
        var c = r[d],
          u = i[d],
          h = u.length,
          p =
            "object" == typeof (y = e.call(c, c && c.__data__, d, r)) && "length" in y
              ? y
              : Array.from(y),
          f = p.length,
          g = (a[d] = Array(f)),
          m = (s[d] = Array(f));
        n(c, u, g, m, (l[d] = Array(h)), p, t);
        for (var y, b, x, v, w = 0, S = 0; w < f; ++w)
          if ((x = g[w])) {
            for (w >= S && (S = w + 1); !(v = m[S]) && ++S < f; );
            x._next = v || null;
          }
      }
      return (((s = new ea(s, r))._enter = a), (s._exit = l), s);
    },
    enter: function () {
      return new ea(this._enter || this._groups.map(j), this._parents);
    },
    exit: function () {
      return new ea(this._exit || this._groups.map(j), this._parents);
    },
    join: function (e, t, n) {
      var r = this.enter(),
        i = this,
        o = this.exit();
      return (
        "function" == typeof e ? (r = e(r)) && (r = r.selection()) : (r = r.append(e + "")),
        null != t && (i = t(i)) && (i = i.selection()),
        null == n ? o.remove() : n(o),
        r && i ? r.merge(i).order() : i
      );
    },
    merge: function (e) {
      for (
        var t = e.selection ? e.selection() : e,
          n = this._groups,
          r = t._groups,
          i = n.length,
          o = r.length,
          s = Math.min(i, o),
          a = Array(i),
          l = 0;
        l < s;
        ++l
      )
        for (var d, c = n[l], u = r[l], h = c.length, p = (a[l] = Array(h)), f = 0; f < h; ++f)
          (d = c[f] || u[f]) && (p[f] = d);
      for (; l < i; ++l) a[l] = n[l];
      return new ea(a, this._parents);
    },
    selection: function () {
      return this;
    },
    order: function () {
      for (var e = this._groups, t = -1, n = e.length; ++t < n; )
        for (var r, i = e[t], o = i.length - 1, s = i[o]; --o >= 0; )
          (r = i[o]) &&
            (s && 4 ^ r.compareDocumentPosition(s) && s.parentNode.insertBefore(r, s), (s = r));
      return this;
    },
    sort: function (e) {
      function t(t, n) {
        return t && n ? e(t.__data__, n.__data__) : !t - !n;
      }
      e || (e = $);
      for (var n = this._groups, r = n.length, i = Array(r), o = 0; o < r; ++o) {
        for (var s, a = n[o], l = a.length, d = (i[o] = Array(l)), c = 0; c < l; ++c)
          (s = a[c]) && (d[c] = s);
        d.sort(t);
      }
      return new ea(i, this._parents).order();
    },
    call: function () {
      var e = arguments[0];
      return ((arguments[0] = this), e.apply(null, arguments), this);
    },
    nodes: function () {
      return Array.from(this);
    },
    node: function () {
      for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
        for (var r = e[t], i = 0, o = r.length; i < o; ++i) {
          var s = r[i];
          if (s) return s;
        }
      return null;
    },
    size: function () {
      let e = 0;
      for (let t of this) ++e;
      return e;
    },
    empty: function () {
      return !this.node();
    },
    each: function (e) {
      for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
        for (var i, o = t[n], s = 0, a = o.length; s < a; ++s)
          (i = o[s]) && e.call(i, i.__data__, s, o);
      return this;
    },
    attr: function (e, t) {
      var n = N(e);
      if (arguments.length < 2) {
        var r = this.node();
        return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
      }
      return this.each(
        (null == t
          ? n.local
            ? function (e) {
                return function () {
                  this.removeAttributeNS(e.space, e.local);
                };
              }
            : function (e) {
                return function () {
                  this.removeAttribute(e);
                };
              }
          : "function" == typeof t
            ? n.local
              ? function (e, t) {
                  return function () {
                    var n = t.apply(this, arguments);
                    null == n
                      ? this.removeAttributeNS(e.space, e.local)
                      : this.setAttributeNS(e.space, e.local, n);
                  };
                }
              : function (e, t) {
                  return function () {
                    var n = t.apply(this, arguments);
                    null == n ? this.removeAttribute(e) : this.setAttribute(e, n);
                  };
                }
            : n.local
              ? function (e, t) {
                  return function () {
                    this.setAttributeNS(e.space, e.local, t);
                  };
                }
              : function (e, t) {
                  return function () {
                    this.setAttribute(e, t);
                  };
                })(n, t),
      );
    },
    style: function (e, t, n) {
      return arguments.length > 1
        ? this.each(
            (null == t
              ? function (e) {
                  return function () {
                    this.style.removeProperty(e);
                  };
                }
              : "function" == typeof t
                ? function (e, t, n) {
                    return function () {
                      var r = t.apply(this, arguments);
                      null == r ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
                    };
                  }
                : function (e, t, n) {
                    return function () {
                      this.style.setProperty(e, t, n);
                    };
                  })(e, t, null == n ? "" : n),
          )
        : H(this.node(), e);
    },
    property: function (e, t) {
      return arguments.length > 1
        ? this.each(
            (null == t
              ? function (e) {
                  return function () {
                    delete this[e];
                  };
                }
              : "function" == typeof t
                ? function (e, t) {
                    return function () {
                      var n = t.apply(this, arguments);
                      null == n ? delete this[e] : (this[e] = n);
                    };
                  }
                : function (e, t) {
                    return function () {
                      this[e] = t;
                    };
                  })(e, t),
          )
        : this.node()[e];
    },
    classed: function (e, t) {
      var n = U(e + "");
      if (arguments.length < 2) {
        for (var r = W(this.node()), i = -1, o = n.length; ++i < o; )
          if (!r.contains(n[i])) return !1;
        return !0;
      }
      return this.each(
        ("function" == typeof t
          ? function (e, t) {
              return function () {
                (t.apply(this, arguments) ? K : V)(this, e);
              };
            }
          : t
            ? function (e) {
                return function () {
                  K(this, e);
                };
              }
            : function (e) {
                return function () {
                  V(this, e);
                };
              })(n, t),
      );
    },
    text: function (e) {
      return arguments.length
        ? this.each(
            null == e
              ? X
              : ("function" == typeof e
                  ? function (e) {
                      return function () {
                        var t = e.apply(this, arguments);
                        this.textContent = null == t ? "" : t;
                      };
                    }
                  : function (e) {
                      return function () {
                        this.textContent = e;
                      };
                    })(e),
          )
        : this.node().textContent;
    },
    html: function (e) {
      return arguments.length
        ? this.each(
            null == e
              ? q
              : ("function" == typeof e
                  ? function (e) {
                      return function () {
                        var t = e.apply(this, arguments);
                        this.innerHTML = null == t ? "" : t;
                      };
                    }
                  : function (e) {
                      return function () {
                        this.innerHTML = e;
                      };
                    })(e),
          )
        : this.node().innerHTML;
    },
    raise: function () {
      return this.each(G);
    },
    lower: function () {
      return this.each(J);
    },
    append: function (e) {
      var t = "function" == typeof e ? e : Z(e);
      return this.select(function () {
        return this.appendChild(t.apply(this, arguments));
      });
    },
    insert: function (e, t) {
      var n = "function" == typeof e ? e : Z(e),
        r = null == t ? Q : "function" == typeof t ? t : k(t);
      return this.select(function () {
        return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
      });
    },
    remove: function () {
      return this.each(ee);
    },
    clone: function (e) {
      return this.select(e ? en : et);
    },
    datum: function (e) {
      return arguments.length ? this.property("__data__", e) : this.node().__data__;
    },
    on: function (e, t, n) {
      var r,
        i,
        o = (e + "")
          .trim()
          .split(/^|\s+/)
          .map(function (e) {
            var t = "",
              n = e.indexOf(".");
            return (n >= 0 && ((t = e.slice(n + 1)), (e = e.slice(0, n))), { type: e, name: t });
          }),
        s = o.length;
      if (arguments.length < 2) {
        var a = this.node().__on;
        if (a) {
          for (var l, d = 0, c = a.length; d < c; ++d)
            for (r = 0, l = a[d]; r < s; ++r)
              if ((i = o[r]).type === l.type && i.name === l.name) return l.value;
        }
        return;
      }
      for (a = t ? ei : er, r = 0; r < s; ++r) this.each(a(o[r], t, n));
      return this;
    },
    dispatch: function (e, t) {
      return this.each(
        ("function" == typeof t
          ? function (e, t) {
              return function () {
                return eo(this, e, t.apply(this, arguments));
              };
            }
          : function (e, t) {
              return function () {
                return eo(this, e, t);
              };
            })(e, t),
      );
    },
    [Symbol.iterator]: function* () {
      for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
        for (var r, i = e[t], o = 0, s = i.length; o < s; ++o) (r = i[o]) && (yield r);
    },
  };
  let eu = { passive: !1 },
    eh = { capture: !0, passive: !1 };
  function ep(e) {
    e.stopImmediatePropagation();
  }
  function ef(e) {
    (e.preventDefault(), e.stopImmediatePropagation());
  }
  function eg(e) {
    var t = e.document.documentElement,
      n = ed(e).on("dragstart.drag", ef, eh);
    "onselectstart" in t
      ? n.on("selectstart.drag", ef, eh)
      : ((t.__noselect = t.style.MozUserSelect), (t.style.MozUserSelect = "none"));
  }
  function em(e, t) {
    var n = e.document.documentElement,
      r = ed(e).on("dragstart.drag", null);
    (t &&
      (r.on("click.drag", ef, eh),
      setTimeout(function () {
        r.on("click.drag", null);
      }, 0)),
      "onselectstart" in n
        ? r.on("selectstart.drag", null)
        : ((n.style.MozUserSelect = n.__noselect), delete n.__noselect));
  }
  let ey = (e) => () => e;
  function eb(
    e,
    {
      sourceEvent: t,
      subject: n,
      target: r,
      identifier: i,
      active: o,
      x: s,
      y: a,
      dx: l,
      dy: d,
      dispatch: c,
    },
  ) {
    Object.defineProperties(this, {
      type: { value: e, enumerable: !0, configurable: !0 },
      sourceEvent: { value: t, enumerable: !0, configurable: !0 },
      subject: { value: n, enumerable: !0, configurable: !0 },
      target: { value: r, enumerable: !0, configurable: !0 },
      identifier: { value: i, enumerable: !0, configurable: !0 },
      active: { value: o, enumerable: !0, configurable: !0 },
      x: { value: s, enumerable: !0, configurable: !0 },
      y: { value: a, enumerable: !0, configurable: !0 },
      dx: { value: l, enumerable: !0, configurable: !0 },
      dy: { value: d, enumerable: !0, configurable: !0 },
      _: { value: c },
    });
  }
  function ex(e) {
    return !e.ctrlKey && !e.button;
  }
  function ev() {
    return this.parentNode;
  }
  function ew(e, t) {
    return null == t ? { x: e.x, y: e.y } : t;
  }
  function eS() {
    return navigator.maxTouchPoints || "ontouchstart" in this;
  }
  function ek() {
    var e,
      t,
      n,
      r,
      i = ex,
      o = ev,
      s = ew,
      a = eS,
      l = {},
      d = x("start", "drag", "end"),
      c = 0,
      u = 0;
    function h(e) {
      e.on("mousedown.drag", p)
        .filter(a)
        .on("touchstart.drag", m)
        .on("touchmove.drag", y, eu)
        .on("touchend.drag touchcancel.drag", b)
        .style("touch-action", "none")
        .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
    }
    function p(s, a) {
      if (!r && i.call(this, s, a)) {
        var l = v(this, o.call(this, s, a), s, a, "mouse");
        l &&
          (ed(s.view).on("mousemove.drag", f, eh).on("mouseup.drag", g, eh),
          eg(s.view),
          ep(s),
          (n = !1),
          (e = s.clientX),
          (t = s.clientY),
          l("start", s));
      }
    }
    function f(r) {
      if ((ef(r), !n)) {
        var i = r.clientX - e,
          o = r.clientY - t;
        n = i * i + o * o > u;
      }
      l.mouse("drag", r);
    }
    function g(e) {
      (ed(e.view).on("mousemove.drag mouseup.drag", null), em(e.view, n), ef(e), l.mouse("end", e));
    }
    function m(e, t) {
      if (i.call(this, e, t)) {
        var n,
          r,
          s = e.changedTouches,
          a = o.call(this, e, t),
          l = s.length;
        for (n = 0; n < l; ++n)
          (r = v(this, a, e, t, s[n].identifier, s[n])) && (ep(e), r("start", e, s[n]));
      }
    }
    function y(e) {
      var t,
        n,
        r = e.changedTouches,
        i = r.length;
      for (t = 0; t < i; ++t) (n = l[r[t].identifier]) && (ef(e), n("drag", e, r[t]));
    }
    function b(e) {
      var t,
        n,
        i = e.changedTouches,
        o = i.length;
      for (
        r && clearTimeout(r),
          r = setTimeout(function () {
            r = null;
          }, 500),
          t = 0;
        t < o;
        ++t
      )
        (n = l[i[t].identifier]) && (ep(e), n("end", e, i[t]));
    }
    function v(e, t, n, r, i, o) {
      var a,
        u,
        p,
        f = d.copy(),
        g = ec(o || n, t);
      if (
        null !=
        (p = s.call(
          e,
          new eb("beforestart", {
            sourceEvent: n,
            target: h,
            identifier: i,
            active: c,
            x: g[0],
            y: g[1],
            dx: 0,
            dy: 0,
            dispatch: f,
          }),
          r,
        ))
      )
        return (
          (a = p.x - g[0] || 0),
          (u = p.y - g[1] || 0),
          function n(o, s, d) {
            var m,
              y = g;
            switch (o) {
              case "start":
                ((l[i] = n), (m = c++));
                break;
              case "end":
                (delete l[i], --c);
              case "drag":
                ((g = ec(d || s, t)), (m = c));
            }
            f.call(
              o,
              e,
              new eb(o, {
                sourceEvent: s,
                subject: p,
                target: h,
                identifier: i,
                active: m,
                x: g[0] + a,
                y: g[1] + u,
                dx: g[0] - y[0],
                dy: g[1] - y[1],
                dispatch: f,
              }),
              r,
            );
          }
        );
    }
    return (
      (h.filter = function (e) {
        return arguments.length ? ((i = "function" == typeof e ? e : ey(!!e)), h) : i;
      }),
      (h.container = function (e) {
        return arguments.length ? ((o = "function" == typeof e ? e : ey(e)), h) : o;
      }),
      (h.subject = function (e) {
        return arguments.length ? ((s = "function" == typeof e ? e : ey(e)), h) : s;
      }),
      (h.touchable = function (e) {
        return arguments.length ? ((a = "function" == typeof e ? e : ey(!!e)), h) : a;
      }),
      (h.on = function () {
        var e = d.on.apply(d, arguments);
        return e === d ? h : e;
      }),
      (h.clickDistance = function (e) {
        return arguments.length ? ((u = (e *= 1) * e), h) : Math.sqrt(u);
      }),
      h
    );
  }
  function eC(e) {
    return ((e = Math.exp(e)) + 1 / e) / 2;
  }
  eb.prototype.on = function () {
    var e = this._.on.apply(this._, arguments);
    return e === this._ ? this : e;
  };
  let eT = (function e(t, n, r) {
    function i(e, i) {
      var o,
        s,
        a = e[0],
        l = e[1],
        d = e[2],
        c = i[0],
        u = i[1],
        h = i[2],
        p = c - a,
        f = u - l,
        g = p * p + f * f;
      if (g < 1e-12)
        ((s = Math.log(h / d) / t),
          (o = function (e) {
            return [a + e * p, l + e * f, d * Math.exp(t * e * s)];
          }));
      else {
        var m = Math.sqrt(g),
          y = (h * h - d * d + r * g) / (2 * d * n * m),
          b = (h * h - d * d - r * g) / (2 * h * n * m),
          x = Math.log(Math.sqrt(y * y + 1) - y);
        ((s = (Math.log(Math.sqrt(b * b + 1) - b) - x) / t),
          (o = function (e) {
            var r,
              i,
              o = e * s,
              c = eC(x),
              u =
                (d / (n * m)) *
                (c * (((r = Math.exp(2 * (r = t * o + x))) - 1) / (r + 1)) -
                  ((i = Math.exp((i = x))) - 1 / i) / 2);
            return [a + u * p, l + u * f, (d * c) / eC(t * o + x)];
          }));
      }
      return ((o.duration = (1e3 * s * t) / Math.SQRT2), o);
    }
    return (
      (i.rho = function (t) {
        var n = Math.max(0.001, +t),
          r = n * n;
        return e(n, r, r * r);
      }),
      i
    );
  })(Math.SQRT2, 2, 4);
  var eP,
    eE,
    e_ = 0,
    eI = 0,
    eM = 0,
    eA = 0,
    ej = 0,
    eO = 0,
    ez = "object" == typeof performance && performance.now ? performance : Date,
    eL =
      "object" == typeof window && window.requestAnimationFrame
        ? window.requestAnimationFrame.bind(window)
        : function (e) {
            setTimeout(e, 17);
          };
  function eD() {
    return ej || (eL(e$), (ej = ez.now() + eO));
  }
  function e$() {
    ej = 0;
  }
  function eF() {
    this._call = this._time = this._next = null;
  }
  function eR(e, t, n) {
    var r = new eF();
    return (r.restart(e, t, n), r);
  }
  function eN() {
    ((ej = (eA = ez.now()) + eO), (e_ = eI = 0));
    try {
      (eD(), ++e_);
      for (var e, t = eP; t; ) ((e = ej - t._time) >= 0 && t._call.call(void 0, e), (t = t._next));
      --e_;
    } finally {
      ((e_ = 0),
        (function () {
          for (var e, t, n = eP, r = 1 / 0; n; )
            n._call
              ? (r > n._time && (r = n._time), (e = n), (n = n._next))
              : ((t = n._next), (n._next = null), (n = e ? (e._next = t) : (eP = t)));
          ((eE = e), eH(r));
        })(),
        (ej = 0));
    }
  }
  function eB() {
    var e = ez.now(),
      t = e - eA;
    t > 1e3 && ((eO -= t), (eA = e));
  }
  function eH(e) {
    !e_ &&
      (eI && (eI = clearTimeout(eI)),
      e - ej > 24
        ? (e < 1 / 0 && (eI = setTimeout(eN, e - ez.now() - eO)), eM && (eM = clearInterval(eM)))
        : (eM || ((eA = ez.now()), (eM = setInterval(eB, 1e3))), (e_ = 1), eL(eN)));
  }
  function eU(e, t, n) {
    var r = new eF();
    return (
      (t = null == t ? 0 : +t),
      r.restart(
        (n) => {
          (r.stop(), e(n + t));
        },
        t,
        n,
      ),
      r
    );
  }
  eF.prototype = eR.prototype = {
    constructor: eF,
    restart: function (e, t, n) {
      if ("function" != typeof e) throw TypeError("callback is not a function");
      ((n = (null == n ? eD() : +n) + (null == t ? 0 : +t)),
        this._next || eE === this || (eE ? (eE._next = this) : (eP = this), (eE = this)),
        (this._call = e),
        (this._time = n),
        eH());
    },
    stop: function () {
      this._call && ((this._call = null), (this._time = 1 / 0), eH());
    },
  };
  var eW = x("start", "end", "cancel", "interrupt"),
    eY = [];
  function eK(e, t, n, r, i, o) {
    var s = e.__transition;
    if (s) {
      if (n in s) return;
    } else e.__transition = {};
    !(function (e, t, n) {
      var r,
        i = e.__transition;
      function o(l) {
        var d, c, u, h;
        if (1 !== n.state) return a();
        for (d in i)
          if ((h = i[d]).name === n.name) {
            if (3 === h.state) return eU(o);
            4 === h.state
              ? ((h.state = 6),
                h.timer.stop(),
                h.on.call("interrupt", e, e.__data__, h.index, h.group),
                delete i[d])
              : +d < t &&
                ((h.state = 6),
                h.timer.stop(),
                h.on.call("cancel", e, e.__data__, h.index, h.group),
                delete i[d]);
          }
        if (
          (eU(function () {
            3 === n.state && ((n.state = 4), n.timer.restart(s, n.delay, n.time), s(l));
          }),
          (n.state = 2),
          n.on.call("start", e, e.__data__, n.index, n.group),
          2 === n.state)
        ) {
          for (n.state = 3, r = Array((u = n.tween.length)), d = 0, c = -1; d < u; ++d)
            (h = n.tween[d].value.call(e, e.__data__, n.index, n.group)) && (r[++c] = h);
          r.length = c + 1;
        }
      }
      function s(t) {
        for (
          var i =
              t < n.duration
                ? n.ease.call(null, t / n.duration)
                : (n.timer.restart(a), (n.state = 5), 1),
            o = -1,
            s = r.length;
          ++o < s;

        )
          r[o].call(e, i);
        5 === n.state && (n.on.call("end", e, e.__data__, n.index, n.group), a());
      }
      function a() {
        for (var r in ((n.state = 6), n.timer.stop(), delete i[t], i)) return;
        delete e.__transition;
      }
      ((i[t] = n),
        (n.timer = eR(
          function (e) {
            ((n.state = 1), n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay));
          },
          0,
          n.time,
        )));
    })(e, n, {
      name: t,
      index: r,
      group: i,
      on: eW,
      tween: eY,
      time: o.time,
      delay: o.delay,
      duration: o.duration,
      ease: o.ease,
      timer: null,
      state: 0,
    });
  }
  function eV(e, t) {
    var n = eq(e, t);
    if (n.state > 0) throw Error("too late; already scheduled");
    return n;
  }
  function eX(e, t) {
    var n = eq(e, t);
    if (n.state > 3) throw Error("too late; already running");
    return n;
  }
  function eq(e, t) {
    var n = e.__transition;
    if (!n || !(n = n[t])) throw Error("transition not found");
    return n;
  }
  function eG(e, t) {
    var n,
      r,
      i,
      o = e.__transition,
      s = !0;
    if (o) {
      for (i in ((t = null == t ? null : t + ""), o)) {
        if ((n = o[i]).name !== t) {
          s = !1;
          continue;
        }
        ((r = n.state > 2 && n.state < 5),
          (n.state = 6),
          n.timer.stop(),
          n.on.call(r ? "interrupt" : "cancel", e, e.__data__, n.index, n.group),
          delete o[i]);
      }
      s && delete e.__transition;
    }
  }
  var eJ = n(83859),
    eZ = 180 / Math.PI,
    eQ = { translateX: 0, translateY: 0, rotate: 0, skewX: 0, scaleX: 1, scaleY: 1 };
  function e0(e, t, n, r, i, o) {
    var s, a, l;
    return (
      (s = Math.sqrt(e * e + t * t)) && ((e /= s), (t /= s)),
      (l = e * n + t * r) && ((n -= e * l), (r -= t * l)),
      (a = Math.sqrt(n * n + r * r)) && ((n /= a), (r /= a), (l /= a)),
      e * r < t * n && ((e = -e), (t = -t), (l = -l), (s = -s)),
      {
        translateX: i,
        translateY: o,
        rotate: Math.atan2(t, e) * eZ,
        skewX: Math.atan(l) * eZ,
        scaleX: s,
        scaleY: a,
      }
    );
  }
  function e1(e, t, n, r) {
    function i(e) {
      return e.length ? e.pop() + " " : "";
    }
    return function (o, s) {
      var a,
        l,
        d,
        c,
        u = [],
        h = [];
      return (
        (o = e(o)),
        (s = e(s)),
        !(function (e, r, i, o, s, a) {
          if (e !== i || r !== o) {
            var l = s.push("translate(", null, t, null, n);
            a.push({ i: l - 4, x: (0, eJ.A)(e, i) }, { i: l - 2, x: (0, eJ.A)(r, o) });
          } else (i || o) && s.push("translate(" + i + t + o + n);
        })(o.translateX, o.translateY, s.translateX, s.translateY, u, h),
        (a = o.rotate),
        (l = s.rotate),
        a !== l
          ? (a - l > 180 ? (l += 360) : l - a > 180 && (a += 360),
            h.push({ i: u.push(i(u) + "rotate(", null, r) - 2, x: (0, eJ.A)(a, l) }))
          : l && u.push(i(u) + "rotate(" + l + r),
        (d = o.skewX),
        (c = s.skewX),
        d !== c
          ? h.push({ i: u.push(i(u) + "skewX(", null, r) - 2, x: (0, eJ.A)(d, c) })
          : c && u.push(i(u) + "skewX(" + c + r),
        !(function (e, t, n, r, o, s) {
          if (e !== n || t !== r) {
            var a = o.push(i(o) + "scale(", null, ",", null, ")");
            s.push({ i: a - 4, x: (0, eJ.A)(e, n) }, { i: a - 2, x: (0, eJ.A)(t, r) });
          } else (1 !== n || 1 !== r) && o.push(i(o) + "scale(" + n + "," + r + ")");
        })(o.scaleX, o.scaleY, s.scaleX, s.scaleY, u, h),
        (o = s = null),
        function (e) {
          for (var t, n = -1, r = h.length; ++n < r; ) u[(t = h[n]).i] = t.x(e);
          return u.join("");
        }
      );
    };
  }
  var e2 = e1(
      function (e) {
        let t = new ("function" == typeof DOMMatrix ? DOMMatrix : WebKitCSSMatrix)(e + "");
        return t.isIdentity ? eQ : e0(t.a, t.b, t.c, t.d, t.e, t.f);
      },
      "px, ",
      "px)",
      "deg)",
    ),
    e5 = e1(
      function (e) {
        return null == e
          ? eQ
          : (c || (c = document.createElementNS("http://www.w3.org/2000/svg", "g")),
              c.setAttribute("transform", e),
              (e = c.transform.baseVal.consolidate()))
            ? e0((e = e.matrix).a, e.b, e.c, e.d, e.e, e.f)
            : eQ;
      },
      ", ",
      ")",
      ")",
    );
  function e3(e, t, n) {
    var r = e._id;
    return (
      e.each(function () {
        var e = eX(this, r);
        (e.value || (e.value = {}))[t] = n.apply(this, arguments);
      }),
      function (e) {
        return eq(e, r).value[t];
      }
    );
  }
  var e6 = n(46166),
    e4 = n(2923),
    e8 = n(22763);
  function e7(e, t) {
    var n;
    return (
      "number" == typeof t
        ? eJ.A
        : t instanceof e6.Ay
          ? e4.Ay
          : (n = (0, e6.Ay)(t))
            ? ((t = n), e4.Ay)
            : e8.A
    )(e, t);
  }
  var e9 = el.prototype.constructor;
  function te(e) {
    return function () {
      this.style.removeProperty(e);
    };
  }
  var tt = 0;
  function tn(e, t, n, r) {
    ((this._groups = e), (this._parents = t), (this._name = n), (this._id = r));
  }
  var tr = el.prototype;
  tn.prototype = function (e) {
    return el().transition(e);
  }.prototype = {
    constructor: tn,
    select: function (e) {
      var t = this._name,
        n = this._id;
      "function" != typeof e && (e = k(e));
      for (var r = this._groups, i = r.length, o = Array(i), s = 0; s < i; ++s)
        for (var a, l, d = r[s], c = d.length, u = (o[s] = Array(c)), h = 0; h < c; ++h)
          (a = d[h]) &&
            (l = e.call(a, a.__data__, h, d)) &&
            ("__data__" in a && (l.__data__ = a.__data__),
            (u[h] = l),
            eK(u[h], t, n, h, u, eq(a, n)));
      return new tn(o, this._parents, t, n);
    },
    selectAll: function (e) {
      var t = this._name,
        n = this._id;
      "function" != typeof e && (e = T(e));
      for (var r = this._groups, i = r.length, o = [], s = [], a = 0; a < i; ++a)
        for (var l, d = r[a], c = d.length, u = 0; u < c; ++u)
          if ((l = d[u])) {
            for (
              var h, p = e.call(l, l.__data__, u, d), f = eq(l, n), g = 0, m = p.length;
              g < m;
              ++g
            )
              (h = p[g]) && eK(h, t, n, g, p, f);
            (o.push(p), s.push(l));
          }
      return new tn(o, s, t, n);
    },
    selectChild: tr.selectChild,
    selectChildren: tr.selectChildren,
    filter: function (e) {
      "function" != typeof e && (e = P(e));
      for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
        for (var o, s = t[i], a = s.length, l = (r[i] = []), d = 0; d < a; ++d)
          (o = s[d]) && e.call(o, o.__data__, d, s) && l.push(o);
      return new tn(r, this._parents, this._name, this._id);
    },
    merge: function (e) {
      if (e._id !== this._id) throw Error();
      for (
        var t = this._groups,
          n = e._groups,
          r = t.length,
          i = n.length,
          o = Math.min(r, i),
          s = Array(r),
          a = 0;
        a < o;
        ++a
      )
        for (var l, d = t[a], c = n[a], u = d.length, h = (s[a] = Array(u)), p = 0; p < u; ++p)
          (l = d[p] || c[p]) && (h[p] = l);
      for (; a < r; ++a) s[a] = t[a];
      return new tn(s, this._parents, this._name, this._id);
    },
    selection: function () {
      return new e9(this._groups, this._parents);
    },
    transition: function () {
      for (
        var e = this._name, t = this._id, n = ++tt, r = this._groups, i = r.length, o = 0;
        o < i;
        ++o
      )
        for (var s, a = r[o], l = a.length, d = 0; d < l; ++d)
          if ((s = a[d])) {
            var c = eq(s, t);
            eK(s, e, n, d, a, {
              time: c.time + c.delay + c.duration,
              delay: 0,
              duration: c.duration,
              ease: c.ease,
            });
          }
      return new tn(r, this._parents, e, n);
    },
    call: tr.call,
    nodes: tr.nodes,
    node: tr.node,
    size: tr.size,
    empty: tr.empty,
    each: tr.each,
    on: function (e, t) {
      var n,
        r,
        i,
        o,
        s,
        a,
        l = this._id;
      return arguments.length < 2
        ? eq(this.node(), l).on.on(e)
        : this.each(
            ((n = l),
            (r = e),
            (i = t),
            (a = (r + "")
              .trim()
              .split(/^|\s+/)
              .every(function (e) {
                var t = e.indexOf(".");
                return (t >= 0 && (e = e.slice(0, t)), !e || "start" === e);
              })
              ? eV
              : eX),
            function () {
              var e = a(this, n),
                t = e.on;
              (t !== o && (s = (o = t).copy()).on(r, i), (e.on = s));
            }),
          );
    },
    attr: function (e, t) {
      var n = N(e),
        r = "transform" === n ? e5 : e7;
      return this.attrTween(
        e,
        "function" == typeof t
          ? (n.local
              ? function (e, t, n) {
                  var r, i, o;
                  return function () {
                    var s,
                      a,
                      l = n(this);
                    return null == l
                      ? void this.removeAttributeNS(e.space, e.local)
                      : (s = this.getAttributeNS(e.space, e.local)) === (a = l + "")
                        ? null
                        : s === r && a === i
                          ? o
                          : ((i = a), (o = t((r = s), l)));
                  };
                }
              : function (e, t, n) {
                  var r, i, o;
                  return function () {
                    var s,
                      a,
                      l = n(this);
                    return null == l
                      ? void this.removeAttribute(e)
                      : (s = this.getAttribute(e)) === (a = l + "")
                        ? null
                        : s === r && a === i
                          ? o
                          : ((i = a), (o = t((r = s), l)));
                  };
                })(n, r, e3(this, "attr." + e, t))
          : null == t
            ? (n.local
                ? function (e) {
                    return function () {
                      this.removeAttributeNS(e.space, e.local);
                    };
                  }
                : function (e) {
                    return function () {
                      this.removeAttribute(e);
                    };
                  })(n)
            : (n.local
                ? function (e, t, n) {
                    var r,
                      i,
                      o = n + "";
                    return function () {
                      var s = this.getAttributeNS(e.space, e.local);
                      return s === o ? null : s === r ? i : (i = t((r = s), n));
                    };
                  }
                : function (e, t, n) {
                    var r,
                      i,
                      o = n + "";
                    return function () {
                      var s = this.getAttribute(e);
                      return s === o ? null : s === r ? i : (i = t((r = s), n));
                    };
                  })(n, r, t),
      );
    },
    attrTween: function (e, t) {
      var n = "attr." + e;
      if (arguments.length < 2) return (n = this.tween(n)) && n._value;
      if (null == t) return this.tween(n, null);
      if ("function" != typeof t) throw Error();
      var r = N(e);
      return this.tween(
        n,
        (r.local
          ? function (e, t) {
              var n, r;
              function i() {
                var i = t.apply(this, arguments);
                return (
                  i !== r &&
                    (n =
                      (r = i) &&
                      function (t) {
                        this.setAttributeNS(e.space, e.local, i.call(this, t));
                      }),
                  n
                );
              }
              return ((i._value = t), i);
            }
          : function (e, t) {
              var n, r;
              function i() {
                var i = t.apply(this, arguments);
                return (
                  i !== r &&
                    (n =
                      (r = i) &&
                      function (t) {
                        this.setAttribute(e, i.call(this, t));
                      }),
                  n
                );
              }
              return ((i._value = t), i);
            })(r, t),
      );
    },
    style: function (e, t, n) {
      var r,
        i,
        o,
        s,
        a,
        l,
        d,
        c,
        u,
        h,
        p,
        f,
        g,
        m,
        y,
        b,
        x,
        v,
        w,
        S,
        k,
        C = "transform" == (e += "") ? e2 : e7;
      return null == t
        ? this.styleTween(
            e,
            ((r = e),
            function () {
              var e = H(this, r),
                t = (this.style.removeProperty(r), H(this, r));
              return e === t ? null : e === i && t === o ? s : (s = C((i = e), (o = t)));
            }),
          ).on("end.style." + e, te(e))
        : "function" == typeof t
          ? this.styleTween(
              e,
              ((a = e),
              (l = e3(this, "style." + e, t)),
              function () {
                var e = H(this, a),
                  t = l(this),
                  n = t + "";
                return (
                  null == t && (this.style.removeProperty(a), (n = t = H(this, a))),
                  e === n ? null : e === d && n === c ? u : ((c = n), (u = C((d = e), t)))
                );
              }),
            ).each(
              ((h = this._id),
              (x = "end." + (b = "style." + (p = e))),
              function () {
                var e = eX(this, h),
                  t = e.on,
                  n = null == e.value[b] ? y || (y = te(p)) : void 0;
                ((t !== f || m !== n) && (g = (f = t).copy()).on(x, (m = n)), (e.on = g));
              }),
            )
          : this.styleTween(
              e,
              ((v = e),
              (k = t + ""),
              function () {
                var e = H(this, v);
                return e === k ? null : e === w ? S : (S = C((w = e), t));
              }),
              n,
            ).on("end.style." + e, null);
    },
    styleTween: function (e, t, n) {
      var r = "style." + (e += "");
      if (arguments.length < 2) return (r = this.tween(r)) && r._value;
      if (null == t) return this.tween(r, null);
      if ("function" != typeof t) throw Error();
      return this.tween(
        r,
        (function (e, t, n) {
          var r, i;
          function o() {
            var o = t.apply(this, arguments);
            return (
              o !== i &&
                (r =
                  (i = o) &&
                  function (t) {
                    this.style.setProperty(e, o.call(this, t), n);
                  }),
              r
            );
          }
          return ((o._value = t), o);
        })(e, t, null == n ? "" : n),
      );
    },
    text: function (e) {
      var t, n;
      return this.tween(
        "text",
        "function" == typeof e
          ? ((t = e3(this, "text", e)),
            function () {
              var e = t(this);
              this.textContent = null == e ? "" : e;
            })
          : ((n = null == e ? "" : e + ""),
            function () {
              this.textContent = n;
            }),
      );
    },
    textTween: function (e) {
      var t = "text";
      if (arguments.length < 1) return (t = this.tween(t)) && t._value;
      if (null == e) return this.tween(t, null);
      if ("function" != typeof e) throw Error();
      return this.tween(
        t,
        (function (e) {
          var t, n;
          function r() {
            var r = e.apply(this, arguments);
            return (
              r !== n &&
                (t =
                  (n = r) &&
                  function (e) {
                    this.textContent = r.call(this, e);
                  }),
              t
            );
          }
          return ((r._value = e), r);
        })(e),
      );
    },
    remove: function () {
      var e;
      return this.on(
        "end.remove",
        ((e = this._id),
        function () {
          var t = this.parentNode;
          for (var n in this.__transition) if (+n !== e) return;
          t && t.removeChild(this);
        }),
      );
    },
    tween: function (e, t) {
      var n = this._id;
      if (((e += ""), arguments.length < 2)) {
        for (var r, i = eq(this.node(), n).tween, o = 0, s = i.length; o < s; ++o)
          if ((r = i[o]).name === e) return r.value;
        return null;
      }
      return this.each(
        (null == t
          ? function (e, t) {
              var n, r;
              return function () {
                var i = eX(this, e),
                  o = i.tween;
                if (o !== n) {
                  r = n = o;
                  for (var s = 0, a = r.length; s < a; ++s)
                    if (r[s].name === t) {
                      (r = r.slice()).splice(s, 1);
                      break;
                    }
                }
                i.tween = r;
              };
            }
          : function (e, t, n) {
              var r, i;
              if ("function" != typeof n) throw Error();
              return function () {
                var o = eX(this, e),
                  s = o.tween;
                if (s !== r) {
                  i = (r = s).slice();
                  for (var a = { name: t, value: n }, l = 0, d = i.length; l < d; ++l)
                    if (i[l].name === t) {
                      i[l] = a;
                      break;
                    }
                  l === d && i.push(a);
                }
                o.tween = i;
              };
            })(n, e, t),
      );
    },
    delay: function (e) {
      var t = this._id;
      return arguments.length
        ? this.each(
            ("function" == typeof e
              ? function (e, t) {
                  return function () {
                    eV(this, e).delay = +t.apply(this, arguments);
                  };
                }
              : function (e, t) {
                  return (
                    (t *= 1),
                    function () {
                      eV(this, e).delay = t;
                    }
                  );
                })(t, e),
          )
        : eq(this.node(), t).delay;
    },
    duration: function (e) {
      var t = this._id;
      return arguments.length
        ? this.each(
            ("function" == typeof e
              ? function (e, t) {
                  return function () {
                    eX(this, e).duration = +t.apply(this, arguments);
                  };
                }
              : function (e, t) {
                  return (
                    (t *= 1),
                    function () {
                      eX(this, e).duration = t;
                    }
                  );
                })(t, e),
          )
        : eq(this.node(), t).duration;
    },
    ease: function (e) {
      var t = this._id;
      return arguments.length
        ? this.each(
            (function (e, t) {
              if ("function" != typeof t) throw Error();
              return function () {
                eX(this, e).ease = t;
              };
            })(t, e),
          )
        : eq(this.node(), t).ease;
    },
    easeVarying: function (e) {
      var t;
      if ("function" != typeof e) throw Error();
      return this.each(
        ((t = this._id),
        function () {
          var n = e.apply(this, arguments);
          if ("function" != typeof n) throw Error();
          eX(this, t).ease = n;
        }),
      );
    },
    end: function () {
      var e,
        t,
        n = this,
        r = n._id,
        i = n.size();
      return new Promise(function (o, s) {
        var a = { value: s },
          l = {
            value: function () {
              0 == --i && o();
            },
          };
        (n.each(function () {
          var n = eX(this, r),
            i = n.on;
          (i !== e &&
            ((t = (e = i).copy())._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)),
            (n.on = t));
        }),
          0 === i && o());
      });
    },
    [Symbol.iterator]: tr[Symbol.iterator],
  };
  var ti = {
    time: null,
    delay: 0,
    duration: 250,
    ease: function (e) {
      return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
    },
  };
  ((el.prototype.interrupt = function (e) {
    return this.each(function () {
      eG(this, e);
    });
  }),
    (el.prototype.transition = function (e) {
      var t, n;
      e instanceof tn
        ? ((t = e._id), (e = e._name))
        : ((t = ++tt), ((n = ti).time = eD()), (e = null == e ? null : e + ""));
      for (var r = this._groups, i = r.length, o = 0; o < i; ++o)
        for (var s, a = r[o], l = a.length, d = 0; d < l; ++d)
          (s = a[d]) &&
            eK(
              s,
              e,
              t,
              d,
              a,
              n ||
                (function (e, t) {
                  for (var n; !(n = e.__transition) || !(n = n[t]); )
                    if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
                  return n;
                })(s, t),
            );
      return new tn(r, this._parents, e, t);
    }));
  let to = (e) => () => e;
  function ts(e, { sourceEvent: t, target: n, transform: r, dispatch: i }) {
    Object.defineProperties(this, {
      type: { value: e, enumerable: !0, configurable: !0 },
      sourceEvent: { value: t, enumerable: !0, configurable: !0 },
      target: { value: n, enumerable: !0, configurable: !0 },
      transform: { value: r, enumerable: !0, configurable: !0 },
      _: { value: i },
    });
  }
  function ta(e, t, n) {
    ((this.k = e), (this.x = t), (this.y = n));
  }
  ta.prototype = {
    constructor: ta,
    scale: function (e) {
      return 1 === e ? this : new ta(this.k * e, this.x, this.y);
    },
    translate: function (e, t) {
      return (0 === e) & (0 === t)
        ? this
        : new ta(this.k, this.x + this.k * e, this.y + this.k * t);
    },
    apply: function (e) {
      return [e[0] * this.k + this.x, e[1] * this.k + this.y];
    },
    applyX: function (e) {
      return e * this.k + this.x;
    },
    applyY: function (e) {
      return e * this.k + this.y;
    },
    invert: function (e) {
      return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
    },
    invertX: function (e) {
      return (e - this.x) / this.k;
    },
    invertY: function (e) {
      return (e - this.y) / this.k;
    },
    rescaleX: function (e) {
      return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
    },
    rescaleY: function (e) {
      return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
    },
    toString: function () {
      return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
    },
  };
  var tl = new ta(1, 0, 0);
  function td(e) {
    for (; !e.__zoom; ) if (!(e = e.parentNode)) return tl;
    return e.__zoom;
  }
  function tc(e) {
    e.stopImmediatePropagation();
  }
  function tu(e) {
    (e.preventDefault(), e.stopImmediatePropagation());
  }
  function th(e) {
    return (!e.ctrlKey || "wheel" === e.type) && !e.button;
  }
  function tp() {
    var e = this;
    return e instanceof SVGElement
      ? (e = e.ownerSVGElement || e).hasAttribute("viewBox")
        ? [
            [(e = e.viewBox.baseVal).x, e.y],
            [e.x + e.width, e.y + e.height],
          ]
        : [
            [0, 0],
            [e.width.baseVal.value, e.height.baseVal.value],
          ]
      : [
          [0, 0],
          [e.clientWidth, e.clientHeight],
        ];
  }
  function tf() {
    return this.__zoom || tl;
  }
  function tg(e) {
    return -e.deltaY * (1 === e.deltaMode ? 0.05 : e.deltaMode ? 1 : 0.002) * (e.ctrlKey ? 10 : 1);
  }
  function tm() {
    return navigator.maxTouchPoints || "ontouchstart" in this;
  }
  function ty(e, t, n) {
    var r = e.invertX(t[0][0]) - n[0][0],
      i = e.invertX(t[1][0]) - n[1][0],
      o = e.invertY(t[0][1]) - n[0][1],
      s = e.invertY(t[1][1]) - n[1][1];
    return e.translate(
      i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i),
      s > o ? (o + s) / 2 : Math.min(0, o) || Math.max(0, s),
    );
  }
  function tb() {
    var e,
      t,
      n,
      r = th,
      i = tp,
      o = ty,
      s = tg,
      a = tm,
      l = [0, 1 / 0],
      d = [
        [-1 / 0, -1 / 0],
        [1 / 0, 1 / 0],
      ],
      c = 250,
      u = eT,
      h = x("start", "zoom", "end"),
      p = 0,
      f = 10;
    function g(e) {
      e.property("__zoom", tf)
        .on("wheel.zoom", k, { passive: !1 })
        .on("mousedown.zoom", C)
        .on("dblclick.zoom", T)
        .filter(a)
        .on("touchstart.zoom", P)
        .on("touchmove.zoom", E)
        .on("touchend.zoom touchcancel.zoom", _)
        .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
    }
    function m(e, t) {
      return (t = Math.max(l[0], Math.min(l[1], t))) === e.k ? e : new ta(t, e.x, e.y);
    }
    function y(e, t, n) {
      var r = t[0] - n[0] * e.k,
        i = t[1] - n[1] * e.k;
      return r === e.x && i === e.y ? e : new ta(e.k, r, i);
    }
    function b(e) {
      return [(+e[0][0] + +e[1][0]) / 2, (+e[0][1] + +e[1][1]) / 2];
    }
    function v(e, t, n, r) {
      e.on("start.zoom", function () {
        w(this, arguments).event(r).start();
      })
        .on("interrupt.zoom end.zoom", function () {
          w(this, arguments).event(r).end();
        })
        .tween("zoom", function () {
          var e = arguments,
            o = w(this, e).event(r),
            s = i.apply(this, e),
            a = null == n ? b(s) : "function" == typeof n ? n.apply(this, e) : n,
            l = Math.max(s[1][0] - s[0][0], s[1][1] - s[0][1]),
            d = this.__zoom,
            c = "function" == typeof t ? t.apply(this, e) : t,
            h = u(d.invert(a).concat(l / d.k), c.invert(a).concat(l / c.k));
          return function (e) {
            if (1 === e) e = c;
            else {
              var t = h(e),
                n = l / t[2];
              e = new ta(n, a[0] - t[0] * n, a[1] - t[1] * n);
            }
            o.zoom(null, e);
          };
        });
    }
    function w(e, t, n) {
      return (!n && e.__zooming) || new S(e, t);
    }
    function S(e, t) {
      ((this.that = e),
        (this.args = t),
        (this.active = 0),
        (this.sourceEvent = null),
        (this.extent = i.apply(e, t)),
        (this.taps = 0));
    }
    function k(e, ...t) {
      if (r.apply(this, arguments)) {
        var n = w(this, t).event(e),
          i = this.__zoom,
          a = Math.max(l[0], Math.min(l[1], i.k * Math.pow(2, s.apply(this, arguments)))),
          c = ec(e);
        if (n.wheel)
          ((n.mouse[0][0] !== c[0] || n.mouse[0][1] !== c[1]) &&
            (n.mouse[1] = i.invert((n.mouse[0] = c))),
            clearTimeout(n.wheel));
        else {
          if (i.k === a) return;
          ((n.mouse = [c, i.invert(c)]), eG(this), n.start());
        }
        (tu(e),
          (n.wheel = setTimeout(function () {
            ((n.wheel = null), n.end());
          }, 150)),
          n.zoom("mouse", o(y(m(i, a), n.mouse[0], n.mouse[1]), n.extent, d)));
      }
    }
    function C(e, ...t) {
      if (!n && r.apply(this, arguments)) {
        var i = e.currentTarget,
          s = w(this, t, !0).event(e),
          a = ed(e.view)
            .on(
              "mousemove.zoom",
              function (e) {
                if ((tu(e), !s.moved)) {
                  var t = e.clientX - c,
                    n = e.clientY - u;
                  s.moved = t * t + n * n > p;
                }
                s.event(e).zoom(
                  "mouse",
                  o(y(s.that.__zoom, (s.mouse[0] = ec(e, i)), s.mouse[1]), s.extent, d),
                );
              },
              !0,
            )
            .on(
              "mouseup.zoom",
              function (e) {
                (a.on("mousemove.zoom mouseup.zoom", null),
                  em(e.view, s.moved),
                  tu(e),
                  s.event(e).end());
              },
              !0,
            ),
          l = ec(e, i),
          c = e.clientX,
          u = e.clientY;
        (eg(e.view), tc(e), (s.mouse = [l, this.__zoom.invert(l)]), eG(this), s.start());
      }
    }
    function T(e, ...t) {
      if (r.apply(this, arguments)) {
        var n = this.__zoom,
          s = ec(e.changedTouches ? e.changedTouches[0] : e, this),
          a = n.invert(s),
          l = n.k * (e.shiftKey ? 0.5 : 2),
          u = o(y(m(n, l), s, a), i.apply(this, t), d);
        (tu(e),
          c > 0
            ? ed(this).transition().duration(c).call(v, u, s, e)
            : ed(this).call(g.transform, u, s, e));
      }
    }
    function P(n, ...i) {
      if (r.apply(this, arguments)) {
        var o,
          s,
          a,
          l,
          d = n.touches,
          c = d.length,
          u = w(this, i, n.changedTouches.length === c).event(n);
        for (tc(n), s = 0; s < c; ++s)
          ((l = [(l = ec((a = d[s]), this)), this.__zoom.invert(l), a.identifier]),
            u.touch0
              ? u.touch1 || u.touch0[2] === l[2] || ((u.touch1 = l), (u.taps = 0))
              : ((u.touch0 = l), (o = !0), (u.taps = 1 + !!e)));
        (e && (e = clearTimeout(e)),
          o &&
            (u.taps < 2 &&
              ((t = l[0]),
              (e = setTimeout(function () {
                e = null;
              }, 500))),
            eG(this),
            u.start()));
      }
    }
    function E(e, ...t) {
      if (this.__zooming) {
        var n,
          r,
          i,
          s,
          a = w(this, t).event(e),
          l = e.changedTouches,
          c = l.length;
        for (tu(e), n = 0; n < c; ++n)
          ((i = ec((r = l[n]), this)),
            a.touch0 && a.touch0[2] === r.identifier
              ? (a.touch0[0] = i)
              : a.touch1 && a.touch1[2] === r.identifier && (a.touch1[0] = i));
        if (((r = a.that.__zoom), a.touch1)) {
          var u = a.touch0[0],
            h = a.touch0[1],
            p = a.touch1[0],
            f = a.touch1[1],
            g = (g = p[0] - u[0]) * g + (g = p[1] - u[1]) * g,
            b = (b = f[0] - h[0]) * b + (b = f[1] - h[1]) * b;
          ((r = m(r, Math.sqrt(g / b))),
            (i = [(u[0] + p[0]) / 2, (u[1] + p[1]) / 2]),
            (s = [(h[0] + f[0]) / 2, (h[1] + f[1]) / 2]));
        } else {
          if (!a.touch0) return;
          ((i = a.touch0[0]), (s = a.touch0[1]));
        }
        a.zoom("touch", o(y(r, i, s), a.extent, d));
      }
    }
    function _(e, ...r) {
      if (this.__zooming) {
        var i,
          o,
          s = w(this, r).event(e),
          a = e.changedTouches,
          l = a.length;
        for (
          tc(e),
            n && clearTimeout(n),
            n = setTimeout(function () {
              n = null;
            }, 500),
            i = 0;
          i < l;
          ++i
        )
          ((o = a[i]),
            s.touch0 && s.touch0[2] === o.identifier
              ? delete s.touch0
              : s.touch1 && s.touch1[2] === o.identifier && delete s.touch1);
        if ((s.touch1 && !s.touch0 && ((s.touch0 = s.touch1), delete s.touch1), s.touch0))
          s.touch0[1] = this.__zoom.invert(s.touch0[0]);
        else if (
          (s.end(), 2 === s.taps && ((o = ec(o, this)), Math.hypot(t[0] - o[0], t[1] - o[1]) < f))
        ) {
          var d = ed(this).on("dblclick.zoom");
          d && d.apply(this, arguments);
        }
      }
    }
    return (
      (g.transform = function (e, t, n, r) {
        var i = e.selection ? e.selection() : e;
        (i.property("__zoom", tf),
          e !== i
            ? v(e, t, n, r)
            : i.interrupt().each(function () {
                w(this, arguments)
                  .event(r)
                  .start()
                  .zoom(null, "function" == typeof t ? t.apply(this, arguments) : t)
                  .end();
              }));
      }),
      (g.scaleBy = function (e, t, n, r) {
        g.scaleTo(
          e,
          function () {
            var e = this.__zoom.k,
              n = "function" == typeof t ? t.apply(this, arguments) : t;
            return e * n;
          },
          n,
          r,
        );
      }),
      (g.scaleTo = function (e, t, n, r) {
        g.transform(
          e,
          function () {
            var e = i.apply(this, arguments),
              r = this.__zoom,
              s = null == n ? b(e) : "function" == typeof n ? n.apply(this, arguments) : n,
              a = r.invert(s),
              l = "function" == typeof t ? t.apply(this, arguments) : t;
            return o(y(m(r, l), s, a), e, d);
          },
          n,
          r,
        );
      }),
      (g.translateBy = function (e, t, n, r) {
        g.transform(
          e,
          function () {
            return o(
              this.__zoom.translate(
                "function" == typeof t ? t.apply(this, arguments) : t,
                "function" == typeof n ? n.apply(this, arguments) : n,
              ),
              i.apply(this, arguments),
              d,
            );
          },
          null,
          r,
        );
      }),
      (g.translateTo = function (e, t, n, r, s) {
        g.transform(
          e,
          function () {
            var e = i.apply(this, arguments),
              s = this.__zoom,
              a = null == r ? b(e) : "function" == typeof r ? r.apply(this, arguments) : r;
            return o(
              tl
                .translate(a[0], a[1])
                .scale(s.k)
                .translate(
                  "function" == typeof t ? -t.apply(this, arguments) : -t,
                  "function" == typeof n ? -n.apply(this, arguments) : -n,
                ),
              e,
              d,
            );
          },
          r,
          s,
        );
      }),
      (S.prototype = {
        event: function (e) {
          return (e && (this.sourceEvent = e), this);
        },
        start: function () {
          return (1 == ++this.active && ((this.that.__zooming = this), this.emit("start")), this);
        },
        zoom: function (e, t) {
          return (
            this.mouse && "mouse" !== e && (this.mouse[1] = t.invert(this.mouse[0])),
            this.touch0 && "touch" !== e && (this.touch0[1] = t.invert(this.touch0[0])),
            this.touch1 && "touch" !== e && (this.touch1[1] = t.invert(this.touch1[0])),
            (this.that.__zoom = t),
            this.emit("zoom"),
            this
          );
        },
        end: function () {
          return (0 == --this.active && (delete this.that.__zooming, this.emit("end")), this);
        },
        emit: function (e) {
          var t = ed(this.that).datum();
          h.call(
            e,
            this.that,
            new ts(e, {
              sourceEvent: this.sourceEvent,
              target: g,
              type: e,
              transform: this.that.__zoom,
              dispatch: h,
            }),
            t,
          );
        },
      }),
      (g.wheelDelta = function (e) {
        return arguments.length ? ((s = "function" == typeof e ? e : to(+e)), g) : s;
      }),
      (g.filter = function (e) {
        return arguments.length ? ((r = "function" == typeof e ? e : to(!!e)), g) : r;
      }),
      (g.touchable = function (e) {
        return arguments.length ? ((a = "function" == typeof e ? e : to(!!e)), g) : a;
      }),
      (g.extent = function (e) {
        return arguments.length
          ? ((i =
              "function" == typeof e
                ? e
                : to([
                    [+e[0][0], +e[0][1]],
                    [+e[1][0], +e[1][1]],
                  ])),
            g)
          : i;
      }),
      (g.scaleExtent = function (e) {
        return arguments.length ? ((l[0] = +e[0]), (l[1] = +e[1]), g) : [l[0], l[1]];
      }),
      (g.translateExtent = function (e) {
        return arguments.length
          ? ((d[0][0] = +e[0][0]),
            (d[1][0] = +e[1][0]),
            (d[0][1] = +e[0][1]),
            (d[1][1] = +e[1][1]),
            g)
          : [
              [d[0][0], d[0][1]],
              [d[1][0], d[1][1]],
            ];
      }),
      (g.constrain = function (e) {
        return arguments.length ? ((o = e), g) : o;
      }),
      (g.duration = function (e) {
        return arguments.length ? ((c = +e), g) : c;
      }),
      (g.interpolate = function (e) {
        return arguments.length ? ((u = e), g) : u;
      }),
      (g.on = function () {
        var e = h.on.apply(h, arguments);
        return e === h ? g : e;
      }),
      (g.clickDistance = function (e) {
        return arguments.length ? ((p = (e *= 1) * e), g) : Math.sqrt(p);
      }),
      (g.tapDistance = function (e) {
        return arguments.length ? ((f = +e), g) : f;
      }),
      g
    );
  }
  td.prototype = ta.prototype;
  var tx = n(67282);
  let tv = {
      error001: (e = "react") =>
        `Seems like you have not used ${"svelte" === e ? "SvelteFlowProvider" : "ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,
      error002: () =>
        "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
      error003: (e) => `Node type "${e}" not found. Using fallback type "default".`,
      error004: () => "The parent container needs a width and a height to render the graph.",
      error005: () => "Only child nodes can use a parent extent.",
      error006: () => "Can't create edge. An edge needs a source and a target.",
      error007: (e) => `The old edge with id=${e} does not exist.`,
      error009: (e) => `Marker type "${e}" doesn't exist.`,
      error008: (e, { id: t, sourceHandle: n, targetHandle: r }) =>
        `Couldn't create edge for ${e} handle id: "${"source" === e ? n : r}", edge id: ${t}.`,
      error010: () =>
        "Handle: No node id found. Make sure to only use a Handle inside a custom Node.",
      error011: (e) => `Edge type "${e}" not found. Using fallback type "default".`,
      error012: (e) =>
        `Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
      error013: (e = "react") =>
        `It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,
      error014: () =>
        "useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",
      error015: () =>
        "It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",
      error016: (e) =>
        `Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`,
    },
    tw = [
      [-1 / 0, -1 / 0],
      [1 / 0, 1 / 0],
    ],
    tS = ["Enter", " ", "Escape"],
    tk = {
      "node.a11yDescription.default":
        "Press enter or space to select a node. Press delete to remove it and escape to cancel.",
      "node.a11yDescription.keyboardDisabled":
        "Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.",
      "node.a11yDescription.ariaLiveMessage": ({ direction: e, x: t, y: n }) =>
        `Moved selected node ${e}. New position, x: ${t}, y: ${n}`,
      "edge.a11yDescription.default":
        "Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.",
      "controls.ariaLabel": "Control Panel",
      "controls.zoomIn.ariaLabel": "Zoom In",
      "controls.zoomOut.ariaLabel": "Zoom Out",
      "controls.fitView.ariaLabel": "Fit View",
      "controls.interactive.ariaLabel": "Toggle Interactivity",
      "minimap.ariaLabel": "Mini Map",
      "handle.ariaLabel": "Handle",
    };
  (((r = u || (u = {})).Strict = "strict"),
    (r.Loose = "loose"),
    ((i = h || (h = {})).Free = "free"),
    (i.Vertical = "vertical"),
    (i.Horizontal = "horizontal"),
    ((o = p || (p = {})).Partial = "partial"),
    (o.Full = "full"));
  let tC = {
    inProgress: !1,
    isValid: null,
    from: null,
    fromHandle: null,
    fromPosition: null,
    fromNode: null,
    to: null,
    toHandle: null,
    toPosition: null,
    toNode: null,
    pointer: null,
  };
  (((s = f || (f = {})).Bezier = "default"),
    (s.Straight = "straight"),
    (s.Step = "step"),
    (s.SmoothStep = "smoothstep"),
    (s.SimpleBezier = "simplebezier"),
    ((a = g || (g = {})).Arrow = "arrow"),
    (a.ArrowClosed = "arrowclosed"),
    ((l = m || (m = {})).Left = "left"),
    (l.Top = "top"),
    (l.Right = "right"),
    (l.Bottom = "bottom"));
  let tT = { [m.Left]: m.Right, [m.Right]: m.Left, [m.Top]: m.Bottom, [m.Bottom]: m.Top },
    tP = (e) => !!e && "object" == typeof e && "id" in e && "source" in e && "target" in e,
    tE = (e) =>
      !!e &&
      "object" == typeof e &&
      "id" in e &&
      "position" in e &&
      !("source" in e) &&
      !("target" in e),
    t_ = (e) =>
      !!e &&
      "object" == typeof e &&
      "id" in e &&
      "internals" in e &&
      !("source" in e) &&
      !("target" in e),
    tI = (e, t = [0, 0]) => {
      let { width: n, height: r } = t6(e),
        i = e.origin ?? t,
        o = n * i[0],
        s = r * i[1];
      return { x: e.position.x - o, y: e.position.y - s };
    },
    tM = (e, t = { nodeOrigin: [0, 0] }) => {
      if (0 === e.length) return { x: 0, y: 0, width: 0, height: 0 };
      let n = !1,
        r = e.reduce(
          (e, r) => {
            let i = "string" == typeof r,
              o = t.nodeLookup || i ? void 0 : r;
            return (t.nodeLookup &&
              (o = i ? t.nodeLookup.get(r) : t_(r) ? r : t.nodeLookup.get(r.id)),
            o)
              ? ((n = !0), tB(e, tY(o, t.nodeOrigin)))
              : e;
          },
          { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 },
        );
      return n ? tU(r) : { x: 0, y: 0, width: 0, height: 0 };
    },
    tA = (e, t = {}) => {
      let n = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 },
        r = !1;
      return (
        e.forEach((e) => {
          (void 0 === t.filter || t.filter(e)) && ((n = tB(n, tY(e))), (r = !0));
        }),
        r ? tU(n) : { x: 0, y: 0, width: 0, height: 0 }
      );
    },
    tj = (e, t, [n, r, i] = [0, 0, 1], o = !1, s = !1) => {
      let a = (t.x - n) / i,
        l = (t.y - r) / i,
        d = t.width / i,
        c = t.height / i,
        u = [];
      for (let t of e.values()) {
        let { measured: e, selectable: n = !0, hidden: r = !1 } = t;
        if ((s && !n) || r) continue;
        let i = e.width ?? t.width ?? t.initialWidth ?? 0,
          h = e.height ?? t.height ?? t.initialHeight ?? 0,
          { x: p, y: f } = t.internals.positionAbsolute,
          g = tV(a, l, d, c, p, f, i, h),
          m = i * h,
          y = o && g > 0;
        (!t.internals.handleBounds || y || g >= m || t.dragging) && u.push(t);
      }
      return u;
    };
  async function tO({ nodes: e, width: t, height: n, panZoom: r, minZoom: i, maxZoom: o }, s) {
    let a, l;
    if (0 === e.size) return !0;
    let d = t2(
      tA(
        ((a = new Map()),
        (l = s?.nodes ? new Set(s.nodes.map((e) => e.id)) : null),
        e.forEach((e) => {
          let t;
          if (s?.includeHiddenNodes) {
            let { width: n, height: r } = t6(e);
            t = n > 0 && r > 0;
          } else t = !!(e.measured.width && e.measured.height && !e.hidden);
          t && (!l || l.has(e.id)) && a.set(e.id, e);
        }),
        a),
      ),
      t,
      n,
      s?.minZoom ?? i,
      s?.maxZoom ?? o,
      s?.padding ?? 0.1,
    );
    return (
      await r.setViewport(d, { duration: s?.duration, ease: s?.ease, interpolate: s?.interpolate }),
      !0
    );
  }
  function tz({
    nodeId: e,
    nextPosition: t,
    nodeLookup: n,
    nodeOrigin: r = [0, 0],
    nodeExtent: i,
    onError: o,
  }) {
    let s = n.get(e),
      a = s.parentId ? n.get(s.parentId) : void 0,
      { x: l, y: d } = a ? a.internals.positionAbsolute : { x: 0, y: 0 },
      c = s.origin ?? r,
      u = s.extent || i;
    if ("parent" !== s.extent || s.expandParent)
      a &&
        t3(s.extent) &&
        (u = [
          [s.extent[0][0] + l, s.extent[0][1] + d],
          [s.extent[1][0] + l, s.extent[1][1] + d],
        ]);
    else if (a) {
      let { width: e, height: t } = t6(a);
      e &&
        t &&
        (u = [
          [l, d],
          [l + e, d + t],
        ]);
    } else o?.("005", tv.error005());
    let h = t3(u) ? t$(t, u, s.measured) : t;
    return (
      (void 0 === s.measured.width || void 0 === s.measured.height) && o?.("015", tv.error015()),
      {
        position: {
          x: h.x - l + (s.measured.width ?? 0) * c[0],
          y: h.y - d + (s.measured.height ?? 0) * c[1],
        },
        positionAbsolute: h,
      }
    );
  }
  async function tL({
    nodesToRemove: e = [],
    edgesToRemove: t = [],
    nodes: n,
    edges: r,
    onBeforeDelete: i,
  }) {
    let o,
      s = new Set(e.map((e) => e.id)),
      a = [];
    for (let e of n) {
      if (!1 === e.deletable) continue;
      let t = s.has(e.id),
        n = !t && e.parentId && a.find((t) => t.id === e.parentId);
      (t || n) && a.push(e);
    }
    let l = new Set(t.map((e) => e.id)),
      d = r.filter((e) => !1 !== e.deletable),
      c =
        ((o = new Set()),
        a.forEach((e) => {
          o.add(e.id);
        }),
        d.filter((e) => o.has(e.source) || o.has(e.target)));
    for (let e of d) l.has(e.id) && !c.find((t) => t.id === e.id) && c.push(e);
    if (!i) return { edges: c, nodes: a };
    let u = await i({ nodes: a, edges: c });
    return "boolean" == typeof u ? (u ? { edges: c, nodes: a } : { edges: [], nodes: [] }) : u;
  }
  let tD = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n),
    t$ = (e = { x: 0, y: 0 }, t, n) => ({
      x: tD(e.x, t[0][0], t[1][0] - (n?.width ?? 0)),
      y: tD(e.y, t[0][1], t[1][1] - (n?.height ?? 0)),
    });
  function tF(e, t, n) {
    let { width: r, height: i } = t6(n),
      { x: o, y: s } = n.internals.positionAbsolute;
    return t$(
      e,
      [
        [o, s],
        [o + r, s + i],
      ],
      t,
    );
  }
  let tR = (e, t, n) =>
      e < t ? tD(Math.abs(e - t), 1, t) / t : e > n ? -tD(Math.abs(e - n), 1, t) / t : 0,
    tN = (e, t, n = 15, r = 40) => [tR(e.x, r, t.width - r) * n, tR(e.y, r, t.height - r) * n],
    tB = (e, t) => ({
      x: Math.min(e.x, t.x),
      y: Math.min(e.y, t.y),
      x2: Math.max(e.x2, t.x2),
      y2: Math.max(e.y2, t.y2),
    }),
    tH = ({ x: e, y: t, width: n, height: r }) => ({ x: e, y: t, x2: e + n, y2: t + r }),
    tU = ({ x: e, y: t, x2: n, y2: r }) => ({ x: e, y: t, width: n - e, height: r - t }),
    tW = (e, t = [0, 0]) => {
      let { x: n, y: r } = t_(e) ? e.internals.positionAbsolute : tI(e, t);
      return {
        x: n,
        y: r,
        width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
        height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0,
      };
    },
    tY = (e, t = [0, 0]) => {
      let { x: n, y: r } = t_(e) ? e.internals.positionAbsolute : tI(e, t);
      return {
        x: n,
        y: r,
        x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
        y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0),
      };
    },
    tK = (e, t) => tU(tB(tH(e), tH(t))),
    tV = (e, t, n, r, i, o, s, a) =>
      Math.ceil(
        Math.max(0, Math.min(e + n, i + s) - Math.max(e, i)) *
          Math.max(0, Math.min(t + r, o + a) - Math.max(t, o)),
      ),
    tX = (e, t) => tV(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height),
    tq = (e) => tG(e.width) && tG(e.height) && tG(e.x) && tG(e.y),
    tG = (e) => !isNaN(e) && isFinite(e),
    tJ = (e, t) => (e, t) => {},
    tZ = (e, t = [1, 1]) => ({
      x: t[0] * Math.round(e.x / t[0]),
      y: t[1] * Math.round(e.y / t[1]),
    }),
    tQ = ({ x: e, y: t }, [n, r, i], o = !1, s = [1, 1]) => {
      let a = { x: (e - n) / i, y: (t - r) / i };
      return o ? tZ(a, s) : a;
    },
    t0 = ({ x: e, y: t }, [n, r, i]) => ({ x: e * i + n, y: t * i + r });
  function t1(e, t) {
    if ("number" == typeof e) return Math.floor((t - t / (1 + e)) * 0.5);
    if ("string" == typeof e && e.endsWith("px")) {
      let t = parseFloat(e);
      if (!Number.isNaN(t)) return Math.floor(t);
    }
    if ("string" == typeof e && e.endsWith("%")) {
      let n = parseFloat(e);
      if (!Number.isNaN(n)) return Math.floor(t * n * 0.01);
    }
    return (
      console.error(
        `The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`,
      ),
      0
    );
  }
  let t2 = (e, t, n, r, i, o) => {
      let s = (function (e, t, n) {
          if ("string" == typeof e || "number" == typeof e) {
            let r = t1(e, n),
              i = t1(e, t);
            return { top: r, right: i, bottom: r, left: i, x: 2 * i, y: 2 * r };
          }
          if ("object" == typeof e) {
            let r = t1(e.top ?? e.y ?? 0, n),
              i = t1(e.bottom ?? e.y ?? 0, n),
              o = t1(e.left ?? e.x ?? 0, t),
              s = t1(e.right ?? e.x ?? 0, t);
            return { top: r, right: s, bottom: i, left: o, x: o + s, y: r + i };
          }
          return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
        })(o, t, n),
        a = tD(Math.min((t - s.x) / e.width, (n - s.y) / e.height), r, i),
        l = e.x + e.width / 2,
        d = e.y + e.height / 2,
        c = t / 2 - l * a,
        u = n / 2 - d * a,
        h = (function (e, t, n, r, i, o) {
          let { x: s, y: a } = t0(e, [t, n, r]),
            { x: l, y: d } = t0({ x: e.x + e.width, y: e.y + e.height }, [t, n, r]);
          return {
            left: Math.floor(s),
            top: Math.floor(a),
            right: Math.floor(i - l),
            bottom: Math.floor(o - d),
          };
        })(e, c, u, a, t, n),
        p = {
          left: Math.min(h.left - s.left, 0),
          top: Math.min(h.top - s.top, 0),
          right: Math.min(h.right - s.right, 0),
          bottom: Math.min(h.bottom - s.bottom, 0),
        };
      return { x: c - p.left + p.right, y: u - p.top + p.bottom, zoom: a };
    },
    t5 = () => "u" > typeof navigator && navigator?.userAgent?.indexOf("Mac") >= 0;
  function t3(e) {
    return null != e && "parent" !== e;
  }
  function t6(e) {
    return {
      width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
      height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0,
    };
  }
  function t4(e) {
    return (
      (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 &&
      (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0
    );
  }
  function t8(e, t = { width: 0, height: 0 }, n, r, i) {
    let o = { ...e },
      s = r.get(n);
    if (s) {
      let e = s.origin || i;
      ((o.x += s.internals.positionAbsolute.x - (t.width ?? 0) * e[0]),
        (o.y += s.internals.positionAbsolute.y - (t.height ?? 0) * e[1]));
    }
    return o;
  }
  function t7(e, t) {
    if (e.size !== t.size) return !1;
    for (let n of e) if (!t.has(n)) return !1;
    return !0;
  }
  function t9() {
    let e, t;
    return {
      promise: new Promise((n, r) => {
        ((e = n), (t = r));
      }),
      resolve: e,
      reject: t,
    };
  }
  function ne(e) {
    return { ...tk, ...(e || {}) };
  }
  function nt(e) {}
  function nn(e) {
    return null === e ? null : e ? "valid" : "invalid";
  }
  function nr(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: i }) {
    let { x: o, y: s } = nd(e),
      a = tQ({ x: o - (i?.left ?? 0), y: s - (i?.top ?? 0) }, r),
      { x: l, y: d } = n ? tZ(a, t) : a;
    return { xSnapped: l, ySnapped: d, ...a };
  }
  let ni = (e) => ({ width: e.offsetWidth, height: e.offsetHeight }),
    no = (e) => e?.getRootNode?.() || window?.document,
    ns = ["INPUT", "SELECT", "TEXTAREA"];
  function na(e) {
    let t = e.composedPath?.()?.[0] || e.target;
    return (
      t?.nodeType === 1 &&
      (ns.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey"))
    );
  }
  let nl = (e) => "clientX" in e,
    nd = (e, t) => {
      let n = nl(e),
        r = n ? e.clientX : e.touches?.[0].clientX,
        i = n ? e.clientY : e.touches?.[0].clientY;
      return { x: r - (t?.left ?? 0), y: i - (t?.top ?? 0) };
    },
    nc = (e, t, n, r, i) => {
      let o = t.querySelectorAll(`.${e}`);
      return o && o.length
        ? Array.from(o).map((t) => {
            let o = t.getBoundingClientRect();
            return {
              id: t.getAttribute("data-handleid"),
              type: e,
              nodeId: i,
              position: t.getAttribute("data-handlepos"),
              x: (o.left - n.left) / r,
              y: (o.top - n.top) / r,
              ...ni(t),
            };
          })
        : null;
    };
  function nu({
    sourceX: e,
    sourceY: t,
    targetX: n,
    targetY: r,
    sourceControlX: i,
    sourceControlY: o,
    targetControlX: s,
    targetControlY: a,
  }) {
    let l = 0.125 * e + 0.375 * i + 0.375 * s + 0.125 * n,
      d = 0.125 * t + 0.375 * o + 0.375 * a + 0.125 * r,
      c = Math.abs(l - e),
      u = Math.abs(d - t);
    return [l, d, c, u];
  }
  function nh(e, t) {
    return e >= 0 ? 0.5 * e : 25 * t * Math.sqrt(-e);
  }
  function np({ pos: e, x1: t, y1: n, x2: r, y2: i, c: o }) {
    switch (e) {
      case m.Left:
        return [t - nh(t - r, o), n];
      case m.Right:
        return [t + nh(r - t, o), n];
      case m.Top:
        return [t, n - nh(n - i, o)];
      case m.Bottom:
        return [t, n + nh(i - n, o)];
    }
  }
  function nf({
    sourceX: e,
    sourceY: t,
    sourcePosition: n = m.Bottom,
    targetX: r,
    targetY: i,
    targetPosition: o = m.Top,
    curvature: s = 0.25,
  }) {
    let [a, l] = np({ pos: n, x1: e, y1: t, x2: r, y2: i, c: s }),
      [d, c] = np({ pos: o, x1: r, y1: i, x2: e, y2: t, c: s }),
      [u, h, p, f] = nu({
        sourceX: e,
        sourceY: t,
        targetX: r,
        targetY: i,
        sourceControlX: a,
        sourceControlY: l,
        targetControlX: d,
        targetControlY: c,
      });
    return [`M${e},${t} C${a},${l} ${d},${c} ${r},${i}`, u, h, p, f];
  }
  function ng({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
    let i = Math.abs(n - e) / 2,
      o = Math.abs(r - t) / 2;
    return [n < e ? n + i : n - i, r < t ? r + o : r - o, i, o];
  }
  function nm({
    sourceNode: e,
    targetNode: t,
    selected: n = !1,
    zIndex: r = 0,
    elevateOnSelect: i = !1,
    zIndexMode: o = "basic",
  }) {
    if ("manual" === o) return r;
    let s = Math.max(
      e.parentId || (i && e.selected) ? e.internals.z : 0,
      t.parentId || (i && t.selected) ? t.internals.z : 0,
    );
    return (i && n ? r + 1e3 : r) + s;
  }
  function ny({ sourceNode: e, targetNode: t, width: n, height: r, transform: i }) {
    let o = tB(tY(e), tY(t));
    return (
      o.x === o.x2 && (o.x2 += 1),
      o.y === o.y2 && (o.y2 += 1),
      tX({ x: -i[0] / i[2], y: -i[1] / i[2], width: n / i[2], height: r / i[2] }, tU(o)) > 0
    );
  }
  let nb = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) =>
      `xy-edge__${e}${t || ""}-${n}${r || ""}`,
    nx = (e, t, n = {}) => {
      let r, i;
      if (!e.source || !e.target) return (n.onError?.("006", tv.error006()), t);
      let o = n.getEdgeId || nb;
      return ((i = r = tP(e) ? { ...e } : { ...e, id: o(e) }),
      t.some(
        (e) =>
          e.source === i.source &&
          e.target === i.target &&
          (e.sourceHandle === i.sourceHandle || (!e.sourceHandle && !i.sourceHandle)) &&
          (e.targetHandle === i.targetHandle || (!e.targetHandle && !i.targetHandle)),
      ))
        ? t
        : (null === r.sourceHandle && delete r.sourceHandle,
          null === r.targetHandle && delete r.targetHandle,
          t.concat(r));
    };
  function nv({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
    let [i, o, s, a] = ng({ sourceX: e, sourceY: t, targetX: n, targetY: r });
    return [`M ${e},${t}L ${n},${r}`, i, o, s, a];
  }
  let nw = {
      [m.Left]: { x: -1, y: 0 },
      [m.Right]: { x: 1, y: 0 },
      [m.Top]: { x: 0, y: -1 },
      [m.Bottom]: { x: 0, y: 1 },
    },
    nS = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
  function nk({
    sourceX: e,
    sourceY: t,
    sourcePosition: n = m.Bottom,
    targetX: r,
    targetY: i,
    targetPosition: o = m.Top,
    borderRadius: s = 5,
    centerX: a,
    centerY: l,
    offset: d = 20,
    stepPosition: c = 0.5,
  }) {
    let [u, h, p, f, g] = (function ({
        source: e,
        sourcePosition: t = m.Bottom,
        target: n,
        targetPosition: r = m.Top,
        center: i,
        offset: o,
        stepPosition: s,
      }) {
        let a,
          l,
          d = nw[t],
          c = nw[r],
          u = { x: e.x + d.x * o, y: e.y + d.y * o },
          h = { x: n.x + c.x * o, y: n.y + c.y * o },
          p = (({ source: e, sourcePosition: t = m.Bottom, target: n }) =>
            t === m.Left || t === m.Right
              ? e.x < n.x
                ? { x: 1, y: 0 }
                : { x: -1, y: 0 }
              : e.y < n.y
                ? { x: 0, y: 1 }
                : { x: 0, y: -1 })({ source: u, sourcePosition: t, target: h }),
          f = 0 !== p.x ? "x" : "y",
          g = p[f],
          y = [],
          b = { x: 0, y: 0 },
          x = { x: 0, y: 0 },
          [, , v, w] = ng({ sourceX: e.x, sourceY: e.y, targetX: n.x, targetY: n.y });
        if (d[f] * c[f] == -1) {
          "x" === f
            ? ((a = i.x ?? u.x + (h.x - u.x) * s), (l = i.y ?? (u.y + h.y) / 2))
            : ((a = i.x ?? (u.x + h.x) / 2), (l = i.y ?? u.y + (h.y - u.y) * s));
          let e = [
              { x: a, y: u.y },
              { x: a, y: h.y },
            ],
            t = [
              { x: u.x, y: l },
              { x: h.x, y: l },
            ];
          y = d[f] === g ? ("x" === f ? e : t) : "x" === f ? t : e;
        } else {
          let i = [{ x: u.x, y: h.y }],
            s = [{ x: h.x, y: u.y }];
          if (((y = "x" === f ? (d.x === g ? s : i) : d.y === g ? i : s), t === r)) {
            let t = Math.abs(e[f] - n[f]);
            if (t <= o) {
              let r = Math.min(o - 1, o - t);
              d[f] === g
                ? (b[f] = (u[f] > e[f] ? -1 : 1) * r)
                : (x[f] = (h[f] > n[f] ? -1 : 1) * r);
            }
          }
          if (t !== r) {
            let e = "x" === f ? "y" : "x",
              t = d[f] === c[e],
              n = u[e] > h[e],
              r = u[e] < h[e];
            ((1 === d[f] && ((!t && n) || (t && r))) || (1 !== d[f] && ((!t && r) || (t && n)))) &&
              (y = "x" === f ? i : s);
          }
          let p = { x: u.x + b.x, y: u.y + b.y },
            m = { x: h.x + x.x, y: h.y + x.y };
          Math.max(Math.abs(p.x - y[0].x), Math.abs(m.x - y[0].x)) >=
          Math.max(Math.abs(p.y - y[0].y), Math.abs(m.y - y[0].y))
            ? ((a = (p.x + m.x) / 2), (l = y[0].y))
            : ((a = y[0].x), (l = (p.y + m.y) / 2));
        }
        let S = { x: u.x + b.x, y: u.y + b.y },
          k = { x: h.x + x.x, y: h.y + x.y };
        return [
          [
            e,
            ...(S.x !== y[0].x || S.y !== y[0].y ? [S] : []),
            ...y,
            ...(k.x !== y[y.length - 1].x || k.y !== y[y.length - 1].y ? [k] : []),
            n,
          ],
          a,
          l,
          v,
          w,
        ];
      })({
        source: { x: e, y: t },
        sourcePosition: n,
        target: { x: r, y: i },
        targetPosition: o,
        center: { x: a, y: l },
        offset: d,
        stepPosition: c,
      }),
      y = `M${u[0].x} ${u[0].y}`;
    for (let e = 1; e < u.length - 1; e++)
      y += (function (e, t, n, r) {
        let i = Math.min(nS(e, t) / 2, nS(t, n) / 2, r),
          { x: o, y: s } = t;
        if ((e.x === o && o === n.x) || (e.y === s && s === n.y)) return `L${o} ${s}`;
        if (e.y === s) {
          let t = e.x < n.x ? -1 : 1,
            r = e.y < n.y ? 1 : -1;
          return `L ${o + i * t},${s}Q ${o},${s} ${o},${s + i * r}`;
        }
        let a = e.x < n.x ? 1 : -1,
          l = e.y < n.y ? -1 : 1;
        return `L ${o},${s + i * l}Q ${o},${s} ${o + i * a},${s}`;
      })(u[e - 1], u[e], u[e + 1], s);
    return [(y += `L${u[u.length - 1].x} ${u[u.length - 1].y}`), h, p, f, g];
  }
  function nC(e) {
    return (
      e &&
      !!(e.internals.handleBounds || e.handles?.length) &&
      !!(e.measured.width || e.width || e.initialWidth)
    );
  }
  function nT(e) {
    let { sourceNode: t, targetNode: n } = e;
    if (!nC(t) || !nC(n)) return null;
    let r = t.internals.handleBounds || nP(t.handles),
      i = n.internals.handleBounds || nP(n.handles),
      o = n_(r?.source ?? [], e.sourceHandle),
      s = n_(
        e.connectionMode === u.Strict
          ? (i?.target ?? [])
          : (i?.target ?? []).concat(i?.source ?? []),
        e.targetHandle,
      );
    if (!o || !s)
      return (
        e.onError?.(
          "008",
          tv.error008(!o ? "source" : "target", {
            id: e.id,
            sourceHandle: e.sourceHandle,
            targetHandle: e.targetHandle,
          }),
        ),
        null
      );
    let a = o?.position || m.Bottom,
      l = s?.position || m.Top,
      d = nE(t, o, a),
      c = nE(n, s, l);
    return {
      sourceX: d.x,
      sourceY: d.y,
      targetX: c.x,
      targetY: c.y,
      sourcePosition: a,
      targetPosition: l,
    };
  }
  function nP(e) {
    if (!e) return null;
    let t = [],
      n = [];
    for (let r of e)
      ((r.width = r.width ?? 1),
        (r.height = r.height ?? 1),
        "source" === r.type ? t.push(r) : "target" === r.type && n.push(r));
    return { source: t, target: n };
  }
  function nE(e, t, n = m.Left, r = !1) {
    let i = (t?.x ?? 0) + e.internals.positionAbsolute.x,
      o = (t?.y ?? 0) + e.internals.positionAbsolute.y,
      { width: s, height: a } = t ?? t6(e);
    if (r) return { x: i + s / 2, y: o + a / 2 };
    switch (t?.position ?? n) {
      case m.Top:
        return { x: i + s / 2, y: o };
      case m.Right:
        return { x: i + s, y: o + a / 2 };
      case m.Bottom:
        return { x: i + s / 2, y: o + a };
      case m.Left:
        return { x: i, y: o + a / 2 };
    }
  }
  function n_(e, t) {
    return (e && (t ? e.find((e) => e.id === t) : e[0])) || null;
  }
  function nI(e, t) {
    if (!e) return "";
    if ("string" == typeof e) return e;
    let n = t ? `${t}__` : "";
    return `${n}${Object.keys(e)
      .sort()
      .map((t) => `${t}=${e[t]}`)
      .join("&")}`;
  }
  function nM(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: i }) {
    let o = new Set();
    return e
      .reduce(
        (e, s) => (
          [s.markerStart || r, s.markerEnd || i].forEach((r) => {
            if (r && "object" == typeof r) {
              let i = nI(r, t);
              o.has(i) || (e.push({ id: i, color: r.color || n, ...r }), o.add(i));
            }
          }),
          e
        ),
        [],
      )
      .sort((e, t) => e.id.localeCompare(t.id));
  }
  let nA = {
      nodeOrigin: [0, 0],
      nodeExtent: tw,
      elevateNodesOnSelect: !0,
      zIndexMode: "basic",
      defaults: {},
    },
    nj = { ...nA, checkEquality: !0 };
  function nO(e, t) {
    let n = { ...e };
    for (let e in t) void 0 !== t[e] && (n[e] = t[e]);
    return n;
  }
  function nz(e, t, n) {
    let r = nO(nA, n);
    for (let n of e.values())
      if (n.parentId) n$(n, e, t, r);
      else {
        let e = t$(tI(n, r.nodeOrigin), t3(n.extent) ? n.extent : r.nodeExtent, t6(n));
        n.internals.positionAbsolute = e;
      }
  }
  function nL(e) {
    return "manual" === e;
  }
  function nD(e, t, n, r = {}) {
    let i = nO(nj, r),
      o = { i: 0 },
      s = new Map(t),
      a = i?.elevateNodesOnSelect && !nL(i.zIndexMode) ? 1e3 : 0,
      l = e.length > 0,
      d = !1;
    for (let c of (t.clear(), n.clear(), e)) {
      let e = s.get(c.id);
      if (i.checkEquality && c === e?.internals.userNode) t.set(c.id, e);
      else {
        let n = t$(tI(c, i.nodeOrigin), t3(c.extent) ? c.extent : i.nodeExtent, t6(c));
        ((e = {
          ...i.defaults,
          ...c,
          measured: { width: c.measured?.width, height: c.measured?.height },
          internals: {
            positionAbsolute: n,
            handleBounds: (function (e, t) {
              if (!e.handles) return e.measured ? t?.internals.handleBounds : void 0;
              let n = [],
                r = [];
              for (let t of e.handles) {
                let i = {
                  id: t.id,
                  width: t.width ?? 1,
                  height: t.height ?? 1,
                  nodeId: e.id,
                  x: t.x,
                  y: t.y,
                  position: t.position,
                  type: t.type,
                };
                "source" === t.type ? n.push(i) : "target" === t.type && r.push(i);
              }
              return { source: n, target: r };
            })(c, e),
            z: nF(c, a, i.zIndexMode),
            userNode: c,
          },
        }),
          t.set(c.id, e));
      }
      ((void 0 !== e.measured && void 0 !== e.measured.width && void 0 !== e.measured.height) ||
        e.hidden ||
        (l = !1),
        c.parentId && n$(e, t, n, r, o),
        (d ||= c.selected ?? !1));
    }
    return { nodesInitialized: l, hasSelectedNodes: d };
  }
  function n$(e, t, n, r, i) {
    let { elevateNodesOnSelect: o, nodeOrigin: s, nodeExtent: a, zIndexMode: l } = nO(nA, r),
      d = e.parentId,
      c = t.get(d);
    if (!c)
      return void console.warn(
        `Parent node ${d} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`,
      );
    (!(function (e, t) {
      if (!e.parentId) return;
      let n = t.get(e.parentId);
      n ? n.set(e.id, e) : t.set(e.parentId, new Map([[e.id, e]]));
    })(e, n),
      i &&
        !c.parentId &&
        void 0 === c.internals.rootParentIndex &&
        "auto" === l &&
        ((c.internals.rootParentIndex = ++i.i), (c.internals.z = c.internals.z + 10 * i.i)),
      i && void 0 !== c.internals.rootParentIndex && (i.i = c.internals.rootParentIndex));
    let {
        x: u,
        y: h,
        z: p,
      } = (function (e, t, n, r, i, o) {
        let { x: s, y: a } = t.internals.positionAbsolute,
          l = t6(e),
          d = tI(e, n),
          c = t3(e.extent) ? t$(d, e.extent, l) : d,
          u = t$({ x: s + c.x, y: a + c.y }, r, l);
        "parent" === e.extent && (u = tF(u, l, t));
        let h = nF(e, i, o),
          p = t.internals.z ?? 0;
        return { x: u.x, y: u.y, z: p >= h ? p + 1 : h };
      })(e, c, s, a, o && !nL(l) ? 1e3 : 0, l),
      { positionAbsolute: f } = e.internals,
      g = u !== f.x || h !== f.y;
    (g || p !== e.internals.z) &&
      t.set(e.id, {
        ...e,
        internals: { ...e.internals, positionAbsolute: g ? { x: u, y: h } : f, z: p },
      });
  }
  function nF(e, t, n) {
    let r = tG(e.zIndex) ? e.zIndex : 0;
    return nL(n) ? r : r + (e.selected ? t : 0);
  }
  function nR(e, t, n, r = [0, 0]) {
    let i = [],
      o = new Map();
    for (let n of e) {
      let e = t.get(n.parentId);
      if (!e) continue;
      let r = tK(o.get(n.parentId)?.expandedRect ?? tW(e), n.rect);
      o.set(n.parentId, { expandedRect: r, parent: e });
    }
    return (
      o.size > 0 &&
        o.forEach(({ expandedRect: t, parent: o }, s) => {
          let a = o.internals.positionAbsolute,
            l = t6(o),
            d = o.origin ?? r,
            c = t.x < a.x ? Math.round(Math.abs(a.x - t.x)) : 0,
            u = t.y < a.y ? Math.round(Math.abs(a.y - t.y)) : 0,
            h = Math.max(l.width, Math.round(t.width)),
            p = Math.max(l.height, Math.round(t.height)),
            f = (h - l.width) * d[0],
            g = (p - l.height) * d[1];
          ((c > 0 || u > 0 || f || g) &&
            (i.push({
              id: s,
              type: "position",
              position: { x: o.position.x - c + f, y: o.position.y - u + g },
            }),
            n.get(s)?.forEach((t) => {
              e.some((e) => e.id === t.id) ||
                i.push({
                  id: t.id,
                  type: "position",
                  position: { x: t.position.x + c, y: t.position.y + u },
                });
            })),
            (l.width < t.width || l.height < t.height || c || u) &&
              i.push({
                id: s,
                type: "dimensions",
                setAttributes: !0,
                dimensions: {
                  width: h + (c ? d[0] * c - f : 0),
                  height: p + (u ? d[1] * u - g : 0),
                },
              }));
        }),
      i
    );
  }
  function nN(e, t, n, r, i, o, s) {
    let a = r?.querySelector(".xyflow__viewport"),
      l = !1;
    if (!a) return { changes: [], updatedInternals: l };
    let d = [],
      c = window.getComputedStyle(a),
      { m22: u } = new window.DOMMatrixReadOnly(c.transform),
      h = [];
    for (let r of e.values()) {
      let e = t.get(r.id);
      if (!e) continue;
      if (e.hidden) {
        (t.set(e.id, { ...e, internals: { ...e.internals, handleBounds: void 0 } }), (l = !0));
        continue;
      }
      let a = ni(r.nodeElement),
        c = e.measured.width !== a.width || e.measured.height !== a.height;
      if (a.width && a.height && (c || !e.internals.handleBounds || r.force)) {
        let p = r.nodeElement.getBoundingClientRect(),
          f = t3(e.extent) ? e.extent : o,
          { positionAbsolute: g } = e.internals;
        if (e.parentId && "parent" === e.extent) {
          let n = t.get(e.parentId);
          n && (g = tF(g, a, n));
        } else f && (g = t$(g, f, a));
        let m = {
          ...e,
          measured: a,
          internals: {
            ...e.internals,
            positionAbsolute: g,
            handleBounds: {
              source: nc("source", r.nodeElement, p, u, e.id),
              target: nc("target", r.nodeElement, p, u, e.id),
            },
          },
        };
        (t.set(e.id, m),
          e.parentId && n$(m, t, n, { nodeOrigin: i, zIndexMode: s }),
          (l = !0),
          c &&
            (d.push({ id: e.id, type: "dimensions", dimensions: a }),
            e.expandParent &&
              e.parentId &&
              h.push({ id: e.id, parentId: e.parentId, rect: tW(m, i) })));
      }
    }
    if (h.length > 0) {
      let e = nR(h, t, n, i);
      d.push(...e);
    }
    return { changes: d, updatedInternals: l };
  }
  async function nB({
    delta: e,
    panZoom: t,
    transform: n,
    translateExtent: r,
    width: i,
    height: o,
  }) {
    if (!t || (!e.x && !e.y)) return !1;
    let s = await t.setViewportConstrained(
      { x: n[0] + e.x, y: n[1] + e.y, zoom: n[2] },
      [
        [0, 0],
        [i, o],
      ],
      r,
    );
    return !!s && (s.x !== n[0] || s.y !== n[1] || s.k !== n[2]);
  }
  function nH(e, t, n, r, i, o) {
    let s = i,
      a = r.get(s) || new Map();
    (r.set(s, a.set(n, t)), (s = `${i}-${e}`));
    let l = r.get(s) || new Map();
    if ((r.set(s, l.set(n, t)), o)) {
      s = `${i}-${e}-${o}`;
      let a = r.get(s) || new Map();
      r.set(s, a.set(n, t));
    }
  }
  function nU(e, t, n) {
    for (let r of (e.clear(), t.clear(), n)) {
      let { source: n, target: i, sourceHandle: o = null, targetHandle: s = null } = r,
        a = { edgeId: r.id, source: n, target: i, sourceHandle: o, targetHandle: s },
        l = `${n}-${o}--${i}-${s}`;
      (nH("source", a, `${i}-${s}--${n}-${o}`, e, n, o),
        nH("target", a, l, e, i, s),
        t.set(r.id, r));
    }
  }
  function nW(e, t, n) {
    let r = e;
    do {
      if (r?.matches?.(t)) return !0;
      if (r === n) break;
      r = r?.parentElement;
    } while (r);
    return !1;
  }
  function nY({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
    let i = [];
    for (let [e, o] of t) {
      let t = n.get(e)?.internals.userNode;
      t && i.push({ ...t, position: o.position, dragging: r });
    }
    if (!e) return [i[0], i];
    let o = n.get(e)?.internals.userNode;
    return [o ? { ...o, position: t.get(e)?.position || o.position, dragging: r } : i[0], i];
  }
  function nK({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: i }) {
    let o = { x: null, y: null },
      s = 0,
      a = new Map(),
      l = !1,
      d = { x: 0, y: 0 },
      c = null,
      u = !1,
      h = null,
      p = !1,
      f = !1,
      g = null;
    return {
      update: function ({
        noDragClassName: m,
        handleSelector: y,
        domNode: b,
        isSelectable: x,
        nodeId: v,
        nodeClickDistance: w = 0,
      }) {
        function S({ x: e, y: n }) {
          let {
            nodeLookup: i,
            nodeExtent: s,
            snapGrid: l,
            snapToGrid: d,
            nodeOrigin: c,
            onNodeDrag: u,
            onSelectionDrag: h,
            onError: p,
            updateNodePositions: m,
          } = t();
          o = { x: e, y: n };
          let y = !1,
            b = a.size > 1,
            x = b && s ? tH(tA(a)) : null,
            w =
              b && d
                ? (function ({ dragItems: e, snapGrid: t, x: n, y: r }) {
                    let i = e.values().next().value;
                    if (!i) return null;
                    let o = { x: n - i.distance.x, y: r - i.distance.y },
                      s = tZ(o, t);
                    return { x: s.x - o.x, y: s.y - o.y };
                  })({ dragItems: a, snapGrid: l, x: e, y: n })
                : null;
          for (let [t, r] of a) {
            if (!i.has(t)) continue;
            let o = { x: e - r.distance.x, y: n - r.distance.y };
            d && (o = w ? { x: Math.round(o.x + w.x), y: Math.round(o.y + w.y) } : tZ(o, l));
            let a = null;
            if (b && s && !r.extent && x) {
              let { positionAbsolute: e } = r.internals,
                t = e.x - x.x + s[0][0],
                n = e.x + r.measured.width - x.x2 + s[1][0];
              a = [
                [t, e.y - x.y + s[0][1]],
                [n, e.y + r.measured.height - x.y2 + s[1][1]],
              ];
            }
            let { position: u, positionAbsolute: h } = tz({
              nodeId: t,
              nextPosition: o,
              nodeLookup: i,
              nodeExtent: a || s,
              nodeOrigin: c,
              onError: p,
            });
            ((y = y || r.position.x !== u.x || r.position.y !== u.y),
              (r.position = u),
              (r.internals.positionAbsolute = h));
          }
          if (((f = f || y), y && (m(a, !0), g && (r || u || (!v && h))))) {
            let [e, t] = nY({ nodeId: v, dragItems: a, nodeLookup: i });
            (r?.(g, a, e, t), u?.(g, e, t), v || h?.(g, t));
          }
        }
        async function k() {
          if (!c) return;
          let { transform: e, panBy: n, autoPanSpeed: r, autoPanOnNodeDrag: i } = t();
          if (!i) {
            ((l = !1), cancelAnimationFrame(s));
            return;
          }
          let [a, u] = tN(d, c, r);
          ((0 !== a || 0 !== u) &&
            ((o.x = (o.x ?? 0) - a / e[2]),
            (o.y = (o.y ?? 0) - u / e[2]),
            (await n({ x: a, y: u })) && S(o)),
            (s = requestAnimationFrame(k)));
        }
        function C(r) {
          let {
            nodeLookup: i,
            multiSelectionActive: s,
            nodesDraggable: l,
            transform: d,
            snapGrid: h,
            snapToGrid: p,
            selectNodesOnDrag: f,
            onNodeDragStart: g,
            onSelectionDragStart: m,
            unselectNodesAndEdges: y,
          } = t();
          ((u = !0), (f && x) || s || !v || i.get(v)?.selected || y(), x && f && v && e?.(v));
          let b = nr(r.sourceEvent, {
            transform: d,
            snapGrid: h,
            snapToGrid: p,
            containerBounds: c,
          });
          if (
            ((o = b),
            (a = (function (e, t, n, r) {
              let i = new Map();
              for (let [o, s] of e)
                if (
                  (s.selected || s.id === r) &&
                  (!s.parentId ||
                    !(function e(t, n) {
                      if (!t.parentId) return !1;
                      let r = n.get(t.parentId);
                      return !!r && (!!r.selected || e(r, n));
                    })(s, e)) &&
                  (s.draggable || (t && void 0 === s.draggable))
                ) {
                  let t = e.get(o);
                  t &&
                    i.set(o, {
                      id: o,
                      position: t.position || { x: 0, y: 0 },
                      distance: {
                        x: n.x - t.internals.positionAbsolute.x,
                        y: n.y - t.internals.positionAbsolute.y,
                      },
                      extent: t.extent,
                      parentId: t.parentId,
                      origin: t.origin,
                      expandParent: t.expandParent,
                      internals: {
                        positionAbsolute: t.internals.positionAbsolute || { x: 0, y: 0 },
                      },
                      measured: { width: t.measured.width ?? 0, height: t.measured.height ?? 0 },
                    });
                }
              return i;
            })(i, l, b, v)).size > 0 &&
              (n || g || (!v && m)))
          ) {
            let [e, t] = nY({ nodeId: v, dragItems: a, nodeLookup: i });
            (n?.(r.sourceEvent, a, e, t), g?.(r.sourceEvent, e, t), v || m?.(r.sourceEvent, t));
          }
        }
        h = ed(b);
        let T = ek()
          .clickDistance(w)
          .on("start", (e) => {
            let {
              domNode: n,
              nodeDragThreshold: r,
              transform: i,
              snapGrid: s,
              snapToGrid: a,
            } = t();
            ((c = n?.getBoundingClientRect() || null),
              (p = !1),
              (f = !1),
              (g = e.sourceEvent),
              0 === r && C(e),
              (o = nr(e.sourceEvent, {
                transform: i,
                snapGrid: s,
                snapToGrid: a,
                containerBounds: c,
              })),
              (d = nd(e.sourceEvent, c)));
          })
          .on("drag", (e) => {
            let {
                autoPanOnNodeDrag: n,
                transform: r,
                snapGrid: i,
                snapToGrid: s,
                nodeDragThreshold: h,
                nodeLookup: f,
              } = t(),
              m = nr(e.sourceEvent, {
                transform: r,
                snapGrid: i,
                snapToGrid: s,
                containerBounds: c,
              });
            if (
              ((g = e.sourceEvent),
              (("touchmove" === e.sourceEvent.type && e.sourceEvent.touches.length > 1) ||
                (v && !f.has(v))) &&
                (p = !0),
              !p)
            ) {
              if ((!l && n && u && ((l = !0), k()), !u)) {
                let t = nd(e.sourceEvent, c),
                  n = t.x - d.x,
                  r = t.y - d.y;
                Math.sqrt(n * n + r * r) > h && C(e);
              }
              (o.x !== m.xSnapped || o.y !== m.ySnapped) &&
                a &&
                u &&
                ((d = nd(e.sourceEvent, c)), S(m));
            }
          })
          .on("end", (e) => {
            if (!u || p) {
              p && a.size > 0 && t().updateNodePositions(a, !1);
              return;
            }
            if (((l = !1), (u = !1), cancelAnimationFrame(s), a.size > 0)) {
              let {
                nodeLookup: n,
                updateNodePositions: r,
                onNodeDragStop: o,
                onSelectionDragStop: s,
              } = t();
              if ((f && (r(a, !1), (f = !1)), i || o || (!v && s))) {
                let [t, r] = nY({ nodeId: v, dragItems: a, nodeLookup: n, dragging: !1 });
                (i?.(e.sourceEvent, a, t, r), o?.(e.sourceEvent, t, r), v || s?.(e.sourceEvent, r));
              }
            }
          })
          .filter((e) => {
            let t = e.target;
            return !e.button && (!m || !nW(t, `.${m}`, b)) && (!y || nW(t, y, b));
          });
        h.call(T);
      },
      destroy: function () {
        h?.on(".drag", null);
      },
    };
  }
  function nV(e, t, n, r, i, o = !1) {
    let s = r.get(e);
    if (!s) return null;
    let a =
        "strict" === i
          ? s.internals.handleBounds?.[t]
          : [
              ...(s.internals.handleBounds?.source ?? []),
              ...(s.internals.handleBounds?.target ?? []),
            ],
      l = (n ? a?.find((e) => e.id === n) : a?.[0]) ?? null;
    return l && o ? { ...l, ...nE(s, l, l.position, !0) } : l;
  }
  function nX(e, t) {
    return e
      ? e
      : t?.classList.contains("target")
        ? "target"
        : t?.classList.contains("source")
          ? "source"
          : null;
  }
  let nq = () => !0;
  function nG(
    e,
    {
      handle: t,
      connectionMode: n,
      fromNodeId: r,
      fromHandleId: i,
      fromType: o,
      doc: s,
      lib: a,
      flowId: l,
      isValidConnection: d = nq,
      nodeLookup: c,
    },
  ) {
    let h = "target" === o,
      p = t
        ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`)
        : null,
      { x: f, y: g } = nd(e),
      m = s.elementFromPoint(f, g),
      y = m?.classList.contains(`${a}-flow__handle`) ? m : p,
      b = { handleDomNode: y, isValid: !1, connection: null, toHandle: null };
    if (y) {
      let e = nX(void 0, y),
        t = y.getAttribute("data-nodeid"),
        o = y.getAttribute("data-handleid"),
        s = y.classList.contains("connectable"),
        a = y.classList.contains("connectableend");
      if (!t || !e) return b;
      let l = {
        source: h ? t : r,
        sourceHandle: h ? o : i,
        target: h ? r : t,
        targetHandle: h ? i : o,
      };
      ((b.connection = l),
        (b.isValid =
          s &&
          a &&
          (n === u.Strict ? (h && "source" === e) || (!h && "target" === e) : t !== r || o !== i) &&
          d(l)),
        (b.toHandle = nV(t, e, o, c, n, !0)));
    }
    return b;
  }
  let nJ = {
    onPointerDown: function (
      e,
      {
        connectionMode: t,
        connectionRadius: n,
        handleId: r,
        nodeId: i,
        edgeUpdaterType: o,
        isTarget: s,
        domNode: a,
        nodeLookup: l,
        lib: d,
        autoPanOnConnect: c,
        flowId: u,
        panBy: h,
        cancelConnection: p,
        onConnectStart: f,
        onConnect: g,
        onConnectEnd: y,
        isValidConnection: b = nq,
        onReconnectEnd: x,
        updateConnection: v,
        getTransform: w,
        getFromHandle: S,
        autoPanSpeed: k,
        dragThreshold: C = 1,
        handleDomNode: T,
      },
    ) {
      let P,
        E = no(e.target),
        _ = 0,
        { x: I, y: M } = nd(e),
        A = nX(o, T),
        j = a?.getBoundingClientRect(),
        O = !1;
      if (!j || !A) return;
      let z = nV(i, A, r, l, t);
      if (!z) return;
      let L = nd(e, j),
        D = !1,
        $ = null,
        F = !1,
        R = null,
        N = { ...z, nodeId: i, type: A, position: z.position },
        B = l.get(i),
        H = {
          inProgress: !0,
          isValid: null,
          from: nE(B, N, m.Left, !0),
          fromHandle: N,
          fromPosition: N.position,
          fromNode: B,
          to: L,
          toHandle: null,
          toPosition: tT[N.position],
          toNode: null,
          pointer: L,
        };
      function U() {
        ((O = !0), v(H), f?.(e, { nodeId: i, handleId: r, handleType: A }));
      }
      function W(e) {
        var o, a;
        let p;
        if (!O) {
          let { x: t, y: n } = nd(e),
            r = t - I,
            i = n - M;
          if (!(r * r + i * i > C * C)) return;
          U();
        }
        if (!S() || !N) return void Y(e);
        let f = w();
        ((P = (function (e, t, n, r) {
          let i = [],
            o = 1 / 0;
          for (let s of (function (e, t, n) {
            let r = [],
              i = { x: e.x - n, y: e.y - n, width: 2 * n, height: 2 * n };
            for (let e of t.values()) tX(i, tW(e)) > 0 && r.push(e);
            return r;
          })(e, n, t + 250))
            for (let n of [
              ...(s.internals.handleBounds?.source ?? []),
              ...(s.internals.handleBounds?.target ?? []),
            ]) {
              if (r.nodeId === n.nodeId && r.type === n.type && r.id === n.id) continue;
              let { x: a, y: l } = nE(s, n, n.position, !0),
                d = Math.sqrt(Math.pow(a - e.x, 2) + Math.pow(l - e.y, 2));
              d > t ||
                (d < o
                  ? ((i = [{ ...n, x: a, y: l }]), (o = d))
                  : d === o && i.push({ ...n, x: a, y: l }));
            }
          if (!i.length) return null;
          if (i.length > 1) {
            let e = "source" === r.type ? "target" : "source";
            return i.find((t) => t.type === e) ?? i[0];
          }
          return i[0];
        })(tQ((L = nd(e, j)), f, !1, [1, 1]), n, l, N)),
          D ||
            (!(function e() {
              if (!c || !j) return;
              let [t, n] = tN(L, j, k);
              (h({ x: t, y: n }), (_ = requestAnimationFrame(e)));
            })(),
            (D = !0)));
        let g = nG(e, {
          handle: P,
          connectionMode: t,
          fromNodeId: i,
          fromHandleId: r,
          fromType: s ? "target" : "source",
          isValidConnection: b,
          doc: E,
          lib: d,
          flowId: u,
          nodeLookup: l,
        });
        ((R = g.handleDomNode),
          ($ = g.connection),
          (o = !!P),
          (a = g.isValid),
          (p = null),
          a ? (p = !0) : o && !a && (p = !1),
          (F = p));
        let y = l.get(i),
          x = y ? nE(y, N, m.Left, !0) : H.from,
          T = {
            ...H,
            from: x,
            isValid: F,
            to: g.toHandle && F ? t0({ x: g.toHandle.x, y: g.toHandle.y }, f) : L,
            toHandle: g.toHandle,
            toPosition: F && g.toHandle ? g.toHandle.position : tT[N.position],
            toNode: g.toHandle ? l.get(g.toHandle.nodeId) : null,
            pointer: L,
          };
        (v(T), (H = T));
      }
      function Y(e) {
        if (!("touches" in e) || !(e.touches.length > 0)) {
          if (O) {
            (P || R) && $ && F && g?.($);
            let { inProgress: t, ...n } = H,
              r = { ...n, toPosition: H.toHandle ? H.toPosition : null };
            (y?.(e, r), o && x?.(e, r));
          }
          (p(),
            cancelAnimationFrame(_),
            (D = !1),
            (F = !1),
            ($ = null),
            (R = null),
            E.removeEventListener("mousemove", W),
            E.removeEventListener("mouseup", Y),
            E.removeEventListener("touchmove", W),
            E.removeEventListener("touchend", Y));
        }
      }
      (0 === C && U(),
        E.addEventListener("mousemove", W),
        E.addEventListener("mouseup", Y),
        E.addEventListener("touchmove", W),
        E.addEventListener("touchend", Y));
    },
    isValid: nG,
  };
  function nZ({ domNode: e, panZoom: t, getTransform: n, getViewScale: r }) {
    let i = ed(e);
    return {
      update: function ({
        translateExtent: e,
        width: o,
        height: s,
        zoomStep: a = 1,
        pannable: l = !0,
        zoomable: d = !0,
        inversePan: c = !1,
      }) {
        let u = [0, 0],
          h = tb()
            .on("start", (e) => {
              ("mousedown" === e.sourceEvent.type || "touchstart" === e.sourceEvent.type) &&
                (u = [
                  e.sourceEvent.clientX ?? e.sourceEvent.touches[0].clientX,
                  e.sourceEvent.clientY ?? e.sourceEvent.touches[0].clientY,
                ]);
            })
            .on(
              "zoom",
              l
                ? (i) => {
                    let a = n();
                    if (
                      ("mousemove" !== i.sourceEvent.type && "touchmove" !== i.sourceEvent.type) ||
                      !t
                    )
                      return;
                    let l = [
                        i.sourceEvent.clientX ?? i.sourceEvent.touches[0].clientX,
                        i.sourceEvent.clientY ?? i.sourceEvent.touches[0].clientY,
                      ],
                      d = [l[0] - u[0], l[1] - u[1]];
                    u = l;
                    let h = r() * Math.max(a[2], Math.log(a[2])) * (c ? -1 : 1),
                      p = { x: a[0] - d[0] * h, y: a[1] - d[1] * h };
                    t.setViewportConstrained(
                      { x: p.x, y: p.y, zoom: a[2] },
                      [
                        [0, 0],
                        [o, s],
                      ],
                      e,
                    );
                  }
                : null,
            )
            .on(
              "zoom.wheel",
              d
                ? (e) => {
                    if ("wheel" !== e.sourceEvent.type || !t) return;
                    let r = n(),
                      i = e.sourceEvent.ctrlKey && t5() ? 10 : 1,
                      o =
                        -e.sourceEvent.deltaY *
                        (1 === e.sourceEvent.deltaMode
                          ? 0.05
                          : e.sourceEvent.deltaMode
                            ? 1
                            : 0.002) *
                        a,
                      s = r[2] * Math.pow(2, o * i);
                    t.scaleTo(s);
                  }
                : null,
            );
        i.call(h, {});
      },
      destroy: function () {
        i.on("zoom", null);
      },
      pointer: ec,
    };
  }
  let nQ = (e) => ({ x: e.x, y: e.y, zoom: e.k }),
    n0 = ({ x: e, y: t, zoom: n }) => tl.translate(e, t).scale(n),
    n1 = (e, t) => e.target.closest(`.${t}`),
    n2 = (e, t) => 2 === t && Array.isArray(e) && e.includes(2),
    n5 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2,
    n3 = (e, t = 0, n = n5, r = () => {}) => {
      let i = "number" == typeof t && t > 0;
      return (i || r(), i ? e.transition().duration(t).ease(n).on("end", r) : e);
    },
    n6 = (e) => {
      let t = e.ctrlKey && t5() ? 10 : 1;
      return -e.deltaY * (1 === e.deltaMode ? 0.05 : e.deltaMode ? 1 : 0.002) * t;
    };
  function n4({
    domNode: e,
    minZoom: t,
    maxZoom: n,
    translateExtent: r,
    viewport: i,
    onPanZoom: o,
    onPanZoomStart: s,
    onPanZoomEnd: a,
    onDraggingChange: l,
  }) {
    let d = {
        isZoomingOrPanning: !1,
        usedRightMouseButton: !1,
        prevViewport: {},
        mouseButton: 0,
        timerId: void 0,
        panScrollTimeout: void 0,
        isPanScrolling: !1,
      },
      c = e.getBoundingClientRect(),
      u = [
        [0, 0],
        [c.width, c.height],
      ],
      p =
        "u" > typeof ResizeObserver
          ? new ResizeObserver((e) => {
              let t = e[0];
              t &&
                (u = [
                  [0, 0],
                  [t.contentRect.width, t.contentRect.height],
                ]);
            })
          : null;
    p?.observe(e);
    let f = tb()
        .extent(() => u)
        .scaleExtent([t, n])
        .translateExtent(r),
      g = ed(e).call(f);
    v(
      { x: i.x, y: i.y, zoom: tD(i.zoom, t, n) },
      [
        [0, 0],
        [c.width, c.height],
      ],
      r,
    );
    let m = g.on("wheel.zoom"),
      y = g.on("dblclick.zoom");
    async function b(e, t) {
      return (
        !!g &&
        new Promise((n) => {
          f?.interpolate(t?.interpolate === "linear" ? tx.A : eT).transform(
            n3(g, t?.duration, t?.ease, () => n(!0)),
            e,
          );
        })
      );
    }
    function x() {
      f.on("zoom", null);
    }
    async function v(e, t, n) {
      let r = n0(e),
        i = f?.constrain()(r, t, n);
      return (i && (await b(i)), i);
    }
    return (
      f.wheelDelta(n6),
      {
        update: function ({
          noWheelClassName: e,
          noPanClassName: t,
          onPaneContextMenu: n,
          userSelectionActive: r,
          panOnScroll: i,
          panOnDrag: c,
          panOnScrollMode: u,
          panOnScrollSpeed: p,
          preventScrolling: b,
          zoomOnPinch: v,
          zoomOnScroll: w,
          zoomOnDoubleClick: S,
          panActivationKeyPressed: k = !1,
          zoomActivationKeyPressed: C,
          lib: T,
          onTransformChange: P,
          connectionInProgress: E,
          paneClickDistance: _,
          selectionOnDrag: I,
        }) {
          r && !d.isZoomingOrPanning && x();
          let M = i && !C && !r;
          f.clickDistance(I ? 1 / 0 : !tG(_) || _ < 0 ? 0 : _);
          let A = M
            ? (function ({
                zoomPanValues: e,
                noWheelClassName: t,
                d3Selection: n,
                d3Zoom: r,
                panOnScrollMode: i,
                panOnScrollSpeed: o,
                zoomOnPinch: s,
                onPanZoomStart: a,
                onPanZoom: l,
                onPanZoomEnd: d,
              }) {
                return (c) => {
                  if (n1(c, t)) return (c.ctrlKey && c.preventDefault(), !1);
                  (c.preventDefault(), c.stopImmediatePropagation());
                  let u = n.property("__zoom").k || 1;
                  if (c.ctrlKey && s) {
                    let e = ec(c),
                      t = u * Math.pow(2, n6(c));
                    r.scaleTo(n, t, e, c);
                    return;
                  }
                  let p = 1 === c.deltaMode ? 20 : 1,
                    f = i === h.Vertical ? 0 : c.deltaX * p,
                    g = i === h.Horizontal ? 0 : c.deltaY * p;
                  (!t5() && c.shiftKey && i !== h.Vertical && ((f = c.deltaY * p), (g = 0)),
                    r.translateBy(n, -(f / u) * o, -(g / u) * o, { internal: !0 }));
                  let m = nQ(n.property("__zoom"));
                  (clearTimeout(e.panScrollTimeout),
                    e.isPanScrolling ? l?.(c, m) : ((e.isPanScrolling = !0), a?.(c, m)),
                    (e.panScrollTimeout = setTimeout(() => {
                      (d?.(c, m), (e.isPanScrolling = !1));
                    }, 150)));
                };
              })({
                zoomPanValues: d,
                noWheelClassName: e,
                d3Selection: g,
                d3Zoom: f,
                panOnScrollMode: u,
                panOnScrollSpeed: p,
                zoomOnPinch: v,
                onPanZoomStart: s,
                onPanZoom: o,
                onPanZoomEnd: a,
              })
            : (function ({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
                return function (r, i) {
                  let o = "wheel" === r.type,
                    s = !t && o && !r.ctrlKey,
                    a = n1(r, e);
                  if ((r.ctrlKey && o && a && r.preventDefault(), s || a)) return null;
                  (r.preventDefault(), n.call(this, r, i));
                };
              })({ noWheelClassName: e, preventScrolling: b, d3ZoomHandler: m });
          g.on("wheel.zoom", A, { passive: !1 });
          let j = (function ({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
            return (r) => {
              if (r.sourceEvent?.internal) return;
              let i = nQ(r.transform);
              ((e.mouseButton = r.sourceEvent?.button || 0),
                (e.isZoomingOrPanning = !0),
                (e.prevViewport = i),
                r.sourceEvent?.type === "mousedown" && t(!0),
                n && n?.(r.sourceEvent, i));
            };
          })({ zoomPanValues: d, onDraggingChange: l, onPanZoomStart: s });
          f.on("start", j);
          let O = (function ({
            zoomPanValues: e,
            panOnDrag: t,
            onPaneContextMenu: n,
            onTransformChange: r,
            onPanZoom: i,
          }) {
            return (o) => {
              ((e.usedRightMouseButton = !!(n && n2(t, e.mouseButton ?? 0))),
                o.sourceEvent?.sync || r([o.transform.x, o.transform.y, o.transform.k]),
                i && !o.sourceEvent?.internal && i?.(o.sourceEvent, nQ(o.transform)));
            };
          })({
            zoomPanValues: d,
            panOnDrag: c,
            onPaneContextMenu: !!n,
            onPanZoom: o,
            onTransformChange: P,
          });
          f.on("zoom", O);
          let z = (function ({
            zoomPanValues: e,
            panOnDrag: t,
            panOnScroll: n,
            onDraggingChange: r,
            onPanZoomEnd: i,
            onPaneContextMenu: o,
          }) {
            return (s) => {
              if (
                !s.sourceEvent?.internal &&
                ((e.isZoomingOrPanning = !1),
                o &&
                  n2(t, e.mouseButton ?? 0) &&
                  !e.usedRightMouseButton &&
                  s.sourceEvent &&
                  o(s.sourceEvent),
                (e.usedRightMouseButton = !1),
                r(!1),
                i)
              ) {
                let t = nQ(s.transform);
                ((e.prevViewport = t),
                  clearTimeout(e.timerId),
                  (e.timerId = setTimeout(() => {
                    i?.(s.sourceEvent, t);
                  }, 150 * !!n)));
              }
            };
          })({
            zoomPanValues: d,
            panOnDrag: c,
            panOnScroll: i,
            onPaneContextMenu: n,
            onPanZoomEnd: a,
            onDraggingChange: l,
          });
          f.on("end", z);
          let L = (function ({
            panActivationKeyPressed: e,
            zoomActivationKeyPressed: t,
            zoomOnScroll: n,
            zoomOnPinch: r,
            panOnDrag: i,
            panOnScroll: o,
            zoomOnDoubleClick: s,
            userSelectionActive: a,
            noWheelClassName: l,
            noPanClassName: d,
            lib: c,
            connectionInProgress: u,
          }) {
            return (h) => {
              let p = t || n,
                f = r && h.ctrlKey,
                g = "wheel" === h.type;
              if (
                1 === h.button &&
                "mousedown" === h.type &&
                (n1(h, `${c}-flow__node`) ||
                  n1(h, `${c}-flow__edge`) ||
                  n1(h, `${c}-flow__selection`) ||
                  n1(h, `${c}-flow__nodesselection`))
              )
                return !0;
              if (
                (!i && !p && !o && !s && !r) ||
                a ||
                (u && !g) ||
                (n1(h, l) && g) ||
                (n1(h, d) && (!g || (o && g && !t))) ||
                (!r && h.ctrlKey && g)
              )
                return !1;
              if (!r && "touchstart" === h.type && h.touches?.length > 1)
                return (h.preventDefault(), !1);
              if (
                (!p && !o && !f && g) ||
                (!i && ("mousedown" === h.type || "touchstart" === h.type)) ||
                (Array.isArray(i) && !i.includes(h.button) && "mousedown" === h.type)
              )
                return !1;
              let m = (Array.isArray(i) && i.includes(h.button)) || !h.button || h.button <= 1;
              return (!h.ctrlKey || g || e) && m;
            };
          })({
            panActivationKeyPressed: k,
            zoomActivationKeyPressed: C,
            panOnDrag: c,
            zoomOnScroll: w,
            panOnScroll: i,
            zoomOnDoubleClick: S,
            zoomOnPinch: v,
            userSelectionActive: r,
            noPanClassName: t,
            noWheelClassName: e,
            lib: T,
            connectionInProgress: E,
          });
          (f.filter(L), S ? g.on("dblclick.zoom", y) : g.on("dblclick.zoom", null));
        },
        destroy: x,
        setViewport: async function e(e, t) {
          let n = n0(e);
          return (await b(n, t), n);
        },
        setViewportConstrained: v,
        getViewport: function () {
          let e = g ? td(g.node()) : { x: 0, y: 0, k: 1 };
          return { x: e.x, y: e.y, zoom: e.k };
        },
        scaleTo: async function e(e, t) {
          return (
            !!g &&
            new Promise((n) => {
              f?.interpolate(t?.interpolate === "linear" ? tx.A : eT).scaleTo(
                n3(g, t?.duration, t?.ease, () => n(!0)),
                e,
              );
            })
          );
        },
        scaleBy: async function e(e, t) {
          return (
            !!g &&
            new Promise((n) => {
              f?.interpolate(t?.interpolate === "linear" ? tx.A : eT).scaleBy(
                n3(g, t?.duration, t?.ease, () => n(!0)),
                e,
              );
            })
          );
        },
        setScaleExtent: function (e) {
          f?.scaleExtent(e);
        },
        setTranslateExtent: function (e) {
          f?.translateExtent(e);
        },
        syncViewport: function (e) {
          if (g) {
            let t = n0(e),
              n = g.property("__zoom");
            (n.k !== e.zoom || n.x !== e.x || n.y !== e.y) &&
              f?.transform(g, t, null, { sync: !0 });
          }
        },
        setClickDistance: function (e) {
          let t = !tG(e) || e < 0 ? 0 : e;
          f?.clickDistance(t);
        },
      }
    );
  }
  (((d = y || (y = {})).Line = "line"), (d.Handle = "handle"));
  let n8 = ["top-left", "top-right", "bottom-left", "bottom-right"],
    n7 = ["top", "right", "bottom", "left"];
  function n9(e) {
    let t = e.includes("right") || e.includes("left"),
      n = e.includes("bottom") || e.includes("top");
    return {
      isHorizontal: t,
      isVertical: n,
      affectsX: e.includes("left"),
      affectsY: e.includes("top"),
    };
  }
  function re(e, t) {
    return Math.max(0, t - e);
  }
  function rt(e, t) {
    return Math.max(0, e - t);
  }
  function rn(e, t, n) {
    return Math.max(0, t - e, e - n);
  }
  let rr = { width: 0, height: 0, x: 0, y: 0 },
    ri = { ...rr, pointerX: 0, pointerY: 0, aspectRatio: 1 };
  function ro({ domNode: e, nodeId: t, getStoreItems: n, onChange: r, onEnd: i }) {
    let o = ed(e),
      s = {
        controlDirection: n9("bottom-right"),
        boundaries: {
          minWidth: 0,
          minHeight: 0,
          maxWidth: Number.MAX_VALUE,
          maxHeight: Number.MAX_VALUE,
        },
        resizeDirection: void 0,
        keepAspectRatio: !1,
      };
    return {
      update: function ({
        controlPosition: e,
        boundaries: a,
        keepAspectRatio: l,
        resizeDirection: d,
        onResizeStart: c,
        onResize: u,
        onResizeEnd: h,
        shouldResize: p,
      }) {
        let f,
          g,
          m,
          y,
          b = { ...rr },
          x = { ...ri };
        s = { boundaries: a, resizeDirection: d, keepAspectRatio: l, controlDirection: n9(e) };
        let v = null,
          w = [],
          S = !1,
          k = ek()
            .on("start", (e) => {
              let {
                nodeLookup: r,
                transform: i,
                snapGrid: o,
                snapToGrid: s,
                nodeOrigin: a,
                paneDomNode: l,
              } = n();
              if (!(f = r.get(t))) return;
              v = l?.getBoundingClientRect() ?? null;
              let { xSnapped: d, ySnapped: u } = nr(e.sourceEvent, {
                transform: i,
                snapGrid: o,
                snapToGrid: s,
                containerBounds: v,
              });
              for (let [e, n] of ((x = {
                ...(b = {
                  width: f.measured.width ?? 0,
                  height: f.measured.height ?? 0,
                  x: f.position.x ?? 0,
                  y: f.position.y ?? 0,
                }),
                pointerX: d,
                pointerY: u,
                aspectRatio: b.width / b.height,
              }),
              (g = void 0),
              (m = t3(f.extent) ? f.extent : void 0),
              f.parentId && ("parent" === f.extent || f.expandParent) && (g = r.get(f.parentId)),
              g &&
                "parent" === f.extent &&
                (m = [
                  [0, 0],
                  [g.measured.width, g.measured.height],
                ]),
              (w = []),
              (y = void 0),
              r))
                if (
                  n.parentId === t &&
                  (w.push({ id: e, position: { ...n.position }, extent: n.extent }),
                  "parent" === n.extent || n.expandParent)
                ) {
                  let e = (function (e, t, n) {
                    let r = t.position.x + e.position.x,
                      i = t.position.y + e.position.y,
                      o = e.measured.width ?? 0,
                      s = e.measured.height ?? 0,
                      a = n[0] * o,
                      l = n[1] * s;
                    return [
                      [r - a, i - l],
                      [r + o - a, i + s - l],
                    ];
                  })(n, f, n.origin ?? a);
                  y = y
                    ? [
                        [Math.min(e[0][0], y[0][0]), Math.min(e[0][1], y[0][1])],
                        [Math.max(e[1][0], y[1][0]), Math.max(e[1][1], y[1][1])],
                      ]
                    : e;
                }
              c?.(e, { ...b });
            })
            .on("drag", (e) => {
              let { transform: t, snapGrid: i, snapToGrid: o, nodeOrigin: a } = n(),
                l = nr(e.sourceEvent, {
                  transform: t,
                  snapGrid: i,
                  snapToGrid: o,
                  containerBounds: v,
                }),
                d = [];
              if (!f) return;
              let { x: c, y: h, width: k, height: C } = b,
                T = {},
                P = f.origin ?? a,
                {
                  width: E,
                  height: _,
                  x: I,
                  y: M,
                } = (function (e, t, n, r, i, o, s, a) {
                  var l, d, c, u;
                  let { affectsX: h, affectsY: p } = t,
                    { isHorizontal: f, isVertical: g } = t,
                    m = f && g,
                    { xSnapped: y, ySnapped: b } = n,
                    { minWidth: x, maxWidth: v, minHeight: w, maxHeight: S } = r,
                    { x: k, y: C, width: T, height: P, aspectRatio: E } = e,
                    _ = Math.floor(f ? y - e.pointerX : 0),
                    I = Math.floor(g ? b - e.pointerY : 0),
                    M = T + (h ? -_ : _),
                    A = P + (p ? -I : I),
                    j = -o[0] * T,
                    O = -o[1] * P,
                    z = rn(M, x, v),
                    L = rn(A, w, S);
                  if (s) {
                    let e = 0,
                      t = 0;
                    (h && _ < 0
                      ? (e = re(k + _ + j, s[0][0]))
                      : !h && _ > 0 && (e = rt(k + M + j, s[1][0])),
                      p && I < 0
                        ? (t = re(C + I + O, s[0][1]))
                        : !p && I > 0 && (t = rt(C + A + O, s[1][1])),
                      (z = Math.max(z, e)),
                      (L = Math.max(L, t)));
                  }
                  if (a) {
                    let e = 0,
                      t = 0;
                    (h && _ > 0
                      ? (e = rt(k + _, a[0][0]))
                      : !h && _ < 0 && (e = re(k + M, a[1][0])),
                      p && I > 0
                        ? (t = rt(C + I, a[0][1]))
                        : !p && I < 0 && (t = re(C + A, a[1][1])),
                      (z = Math.max(z, e)),
                      (L = Math.max(L, t)));
                  }
                  if (i) {
                    if (f) {
                      ((z = Math.max(z, rn(M / E, w, S) * E)), s) &&
                        (z = Math.max(
                          z,
                          (h || p) && (!h || p || !m)
                            ? re(C + O + (h ? _ : -_) / E, s[0][1]) * E
                            : rt(C + O + M / E, s[1][1]) * E,
                        ));
                      a &&
                        (z = Math.max(
                          z,
                          (h || p) && (!h || p || !m)
                            ? rt(C + (h ? _ : -_) / E, a[0][1]) * E
                            : re(C + M / E, a[1][1]) * E,
                        ));
                    }
                    if (g) {
                      ((L = Math.max(L, rn(A * E, x, v) / E)), s) &&
                        (L = Math.max(
                          L,
                          (h || p) && (!p || h || !m)
                            ? re(k + (p ? I : -I) * E + j, s[0][0]) / E
                            : rt(k + A * E + j, s[1][0]) / E,
                        ));
                      a &&
                        (L = Math.max(
                          L,
                          (h || p) && (!p || h || !m)
                            ? rt(k + (p ? I : -I) * E, a[0][0]) / E
                            : re(k + A * E, a[1][0]) / E,
                        ));
                    }
                  }
                  ((I += I < 0 ? L : -L),
                    (_ += _ < 0 ? z : -z),
                    i &&
                      (m
                        ? M > A * E
                          ? (I = (((l = h), (d = p), l ? !d : d) ? -_ : _) / E)
                          : (_ = (((c = h), (u = p), c ? !u : u) ? -I : I) * E)
                        : f
                          ? ((I = _ / E), (p = h))
                          : ((_ = I * E), (h = p))));
                  let D = h ? k + _ : k,
                    $ = p ? C + I : C;
                  return {
                    width: T + (h ? -_ : _),
                    height: P + (p ? -I : I),
                    x: o[0] * _ * (h ? -1 : 1) + D,
                    y: o[1] * I * (p ? -1 : 1) + $,
                  };
                })(x, s.controlDirection, l, s.boundaries, s.keepAspectRatio, P, m, y),
                A = E !== k,
                j = _ !== C,
                O = I !== c && A,
                z = M !== h && j;
              if (!O && !z && !A && !j) return;
              if (
                (O || z || 1 === P[0] || 1 === P[1]) &&
                ((T.x = O ? I : b.x), (T.y = z ? M : b.y), (b.x = T.x), (b.y = T.y), w.length > 0)
              ) {
                let e = I - c,
                  t = M - h;
                for (let n of w)
                  ((n.position = {
                    x: n.position.x - e + P[0] * (E - k),
                    y: n.position.y - t + P[1] * (_ - C),
                  }),
                    d.push(n));
              }
              if (
                ((A || j) &&
                  ((T.width =
                    A && (!s.resizeDirection || "horizontal" === s.resizeDirection) ? E : b.width),
                  (T.height =
                    j && (!s.resizeDirection || "vertical" === s.resizeDirection) ? _ : b.height),
                  (b.width = T.width),
                  (b.height = T.height)),
                g && f.expandParent)
              ) {
                let e = P[0] * (T.width ?? 0);
                T.x && T.x < e && ((b.x = e), (x.x = x.x - (T.x - e)));
                let t = P[1] * (T.height ?? 0);
                T.y && T.y < t && ((b.y = t), (x.y = x.y - (T.y - t)));
              }
              let L = (function ({
                  width: e,
                  prevWidth: t,
                  height: n,
                  prevHeight: r,
                  affectsX: i,
                  affectsY: o,
                }) {
                  let s = e - t,
                    a = n - r,
                    l = [s > 0 ? 1 : s < 0 ? -1 : 0, a > 0 ? 1 : a < 0 ? -1 : 0];
                  return (s && i && (l[0] = -1 * l[0]), a && o && (l[1] = -1 * l[1]), l);
                })({
                  width: b.width,
                  prevWidth: k,
                  height: b.height,
                  prevHeight: C,
                  affectsX: s.controlDirection.affectsX,
                  affectsY: s.controlDirection.affectsY,
                }),
                D = { ...b, direction: L };
              !1 !== p?.(e, D) && ((S = !0), u?.(e, D), r(T, d));
            })
            .on("end", (e) => {
              S && (h?.(e, { ...b }), i?.({ ...b }), (S = !1));
            });
        o.call(k);
      },
      destroy: function () {
        o.on(".drag", null);
      },
    };
  }
};
export default factory;
