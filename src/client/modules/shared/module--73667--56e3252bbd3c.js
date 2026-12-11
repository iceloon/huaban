// Webpack 73667
const factory = (e) => {
  "use strict";
  var t = Object.prototype.hasOwnProperty,
    r = "~";
  function n() {}
  function i(e, t, r) {
    ((this.fn = e), (this.context = t), (this.once = r || !1));
  }
  function a(e, t, n, a, o) {
    if ("function" != typeof n) throw TypeError("The listener must be a function");
    var l = new i(n, a || e, o),
      u = r ? r + t : t;
    return (
      e._events[u]
        ? e._events[u].fn
          ? (e._events[u] = [e._events[u], l])
          : e._events[u].push(l)
        : ((e._events[u] = l), e._eventsCount++),
      e
    );
  }
  function o(e, t) {
    0 == --e._eventsCount ? (e._events = new n()) : delete e._events[t];
  }
  function l() {
    ((this._events = new n()), (this._eventsCount = 0));
  }
  (Object.create && ((n.prototype = Object.create(null)), new n().__proto__ || (r = !1)),
    (l.prototype.eventNames = function () {
      var e,
        n,
        i = [];
      if (0 === this._eventsCount) return i;
      for (n in (e = this._events)) t.call(e, n) && i.push(r ? n.slice(1) : n);
      return Object.getOwnPropertySymbols ? i.concat(Object.getOwnPropertySymbols(e)) : i;
    }),
    (l.prototype.listeners = function (e) {
      var t = r ? r + e : e,
        n = this._events[t];
      if (!n) return [];
      if (n.fn) return [n.fn];
      for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
      return o;
    }),
    (l.prototype.listenerCount = function (e) {
      var t = r ? r + e : e,
        n = this._events[t];
      return n ? (n.fn ? 1 : n.length) : 0;
    }),
    (l.prototype.emit = function (e, t, n, i, a, o) {
      var l = r ? r + e : e;
      if (!this._events[l]) return !1;
      var u,
        c,
        s = this._events[l],
        f = arguments.length;
      if (s.fn) {
        switch ((s.once && this.removeListener(e, s.fn, void 0, !0), f)) {
          case 1:
            return (s.fn.call(s.context), !0);
          case 2:
            return (s.fn.call(s.context, t), !0);
          case 3:
            return (s.fn.call(s.context, t, n), !0);
          case 4:
            return (s.fn.call(s.context, t, n, i), !0);
          case 5:
            return (s.fn.call(s.context, t, n, i, a), !0);
          case 6:
            return (s.fn.call(s.context, t, n, i, a, o), !0);
        }
        for (c = 1, u = Array(f - 1); c < f; c++) u[c - 1] = arguments[c];
        s.fn.apply(s.context, u);
      } else {
        var d,
          h = s.length;
        for (c = 0; c < h; c++)
          switch ((s[c].once && this.removeListener(e, s[c].fn, void 0, !0), f)) {
            case 1:
              s[c].fn.call(s[c].context);
              break;
            case 2:
              s[c].fn.call(s[c].context, t);
              break;
            case 3:
              s[c].fn.call(s[c].context, t, n);
              break;
            case 4:
              s[c].fn.call(s[c].context, t, n, i);
              break;
            default:
              if (!u) for (d = 1, u = Array(f - 1); d < f; d++) u[d - 1] = arguments[d];
              s[c].fn.apply(s[c].context, u);
          }
      }
      return !0;
    }),
    (l.prototype.on = function (e, t, r) {
      return a(this, e, t, r, !1);
    }),
    (l.prototype.once = function (e, t, r) {
      return a(this, e, t, r, !0);
    }),
    (l.prototype.removeListener = function (e, t, n, i) {
      var a = r ? r + e : e;
      if (!this._events[a]) return this;
      if (!t) return (o(this, a), this);
      var l = this._events[a];
      if (l.fn) l.fn !== t || (i && !l.once) || (n && l.context !== n) || o(this, a);
      else {
        for (var u = 0, c = [], s = l.length; u < s; u++)
          (l[u].fn !== t || (i && !l[u].once) || (n && l[u].context !== n)) && c.push(l[u]);
        c.length ? (this._events[a] = 1 === c.length ? c[0] : c) : o(this, a);
      }
      return this;
    }),
    (l.prototype.removeAllListeners = function (e) {
      var t;
      return (
        e
          ? ((t = r ? r + e : e), this._events[t] && o(this, t))
          : ((this._events = new n()), (this._eventsCount = 0)),
        this
      );
    }),
    (l.prototype.off = l.prototype.removeListener),
    (l.prototype.addListener = l.prototype.on),
    (l.prefixed = r),
    (l.EventEmitter = l),
    (e.exports = l));
};
export default factory;
