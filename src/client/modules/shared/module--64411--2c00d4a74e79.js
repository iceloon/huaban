// Webpack 64411
const factory = (e) => {
  "use strict";
  var t = Object.prototype.hasOwnProperty,
    n = "~";
  function r() {}
  function i(e, t, n) {
    ((this.fn = e), (this.context = t), (this.once = n || !1));
  }
  function o(e, t, r, o, s) {
    if ("function" != typeof r) throw TypeError("The listener must be a function");
    var a = new i(r, o || e, s),
      l = n ? n + t : t;
    return (
      e._events[l]
        ? e._events[l].fn
          ? (e._events[l] = [e._events[l], a])
          : e._events[l].push(a)
        : ((e._events[l] = a), e._eventsCount++),
      e
    );
  }
  function s(e, t) {
    0 == --e._eventsCount ? (e._events = new r()) : delete e._events[t];
  }
  function a() {
    ((this._events = new r()), (this._eventsCount = 0));
  }
  (Object.create && ((r.prototype = Object.create(null)), new r().__proto__ || (n = !1)),
    (a.prototype.eventNames = function () {
      var e,
        r,
        i = [];
      if (0 === this._eventsCount) return i;
      for (r in (e = this._events)) t.call(e, r) && i.push(n ? r.slice(1) : r);
      return Object.getOwnPropertySymbols ? i.concat(Object.getOwnPropertySymbols(e)) : i;
    }),
    (a.prototype.listeners = function (e) {
      var t = n ? n + e : e,
        r = this._events[t];
      if (!r) return [];
      if (r.fn) return [r.fn];
      for (var i = 0, o = r.length, s = Array(o); i < o; i++) s[i] = r[i].fn;
      return s;
    }),
    (a.prototype.listenerCount = function (e) {
      var t = n ? n + e : e,
        r = this._events[t];
      return r ? (r.fn ? 1 : r.length) : 0;
    }),
    (a.prototype.emit = function (e, t, r, i, o, s) {
      var a = n ? n + e : e;
      if (!this._events[a]) return !1;
      var l,
        d,
        c = this._events[a],
        u = arguments.length;
      if (c.fn) {
        switch ((c.once && this.removeListener(e, c.fn, void 0, !0), u)) {
          case 1:
            return (c.fn.call(c.context), !0);
          case 2:
            return (c.fn.call(c.context, t), !0);
          case 3:
            return (c.fn.call(c.context, t, r), !0);
          case 4:
            return (c.fn.call(c.context, t, r, i), !0);
          case 5:
            return (c.fn.call(c.context, t, r, i, o), !0);
          case 6:
            return (c.fn.call(c.context, t, r, i, o, s), !0);
        }
        for (d = 1, l = Array(u - 1); d < u; d++) l[d - 1] = arguments[d];
        c.fn.apply(c.context, l);
      } else {
        var h,
          p = c.length;
        for (d = 0; d < p; d++)
          switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), u)) {
            case 1:
              c[d].fn.call(c[d].context);
              break;
            case 2:
              c[d].fn.call(c[d].context, t);
              break;
            case 3:
              c[d].fn.call(c[d].context, t, r);
              break;
            case 4:
              c[d].fn.call(c[d].context, t, r, i);
              break;
            default:
              if (!l) for (h = 1, l = Array(u - 1); h < u; h++) l[h - 1] = arguments[h];
              c[d].fn.apply(c[d].context, l);
          }
      }
      return !0;
    }),
    (a.prototype.on = function (e, t, n) {
      return o(this, e, t, n, !1);
    }),
    (a.prototype.once = function (e, t, n) {
      return o(this, e, t, n, !0);
    }),
    (a.prototype.removeListener = function (e, t, r, i) {
      var o = n ? n + e : e;
      if (!this._events[o]) return this;
      if (!t) return (s(this, o), this);
      var a = this._events[o];
      if (a.fn) a.fn !== t || (i && !a.once) || (r && a.context !== r) || s(this, o);
      else {
        for (var l = 0, d = [], c = a.length; l < c; l++)
          (a[l].fn !== t || (i && !a[l].once) || (r && a[l].context !== r)) && d.push(a[l]);
        d.length ? (this._events[o] = 1 === d.length ? d[0] : d) : s(this, o);
      }
      return this;
    }),
    (a.prototype.removeAllListeners = function (e) {
      var t;
      return (
        e
          ? ((t = n ? n + e : e), this._events[t] && s(this, t))
          : ((this._events = new r()), (this._eventsCount = 0)),
        this
      );
    }),
    (a.prototype.off = a.prototype.removeListener),
    (a.prototype.addListener = a.prototype.on),
    (a.prefixed = n),
    (a.EventEmitter = a),
    (e.exports = a));
};
export default factory;
