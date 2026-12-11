// Webpack 99226
const factory = (e, t, n) => {
  n.d(t, {
    AO: () => p,
    Kr: () => h,
    N: () => R,
    Qp: () => w,
    XJ: () => y,
    Yu: () => E,
    bp: () => x,
    nq: () => g,
    vF: () => v,
    yV: () => T,
  });
  var r = n(6791),
    i = n(81456),
    o = n(93093),
    l = n(86058);
  function u(e) {
    for (let t of Array.from(e.children)) if ("summary" === (0, r.mq)(t)) return t;
    return null;
  }
  function s(e) {
    let t = e ? (0, r.mq)(e) : "";
    return (
      null != e &&
      e.matches(
        'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]',
      ) &&
      ("summary" !== t ||
        (null != e.parentElement &&
          "details" === (0, r.mq)(e.parentElement) &&
          u(e.parentElement) === e)) &&
      ("details" !== t || null == u(e)) &&
      ("input" !== t || "hidden" !== e.type)
    );
  }
  function c(e) {
    if (!s(e) || !e.isConnected || e.matches(":disabled")) return !1;
    for (
      let t = e;
      t;
      t = (function (e) {
        let t = e.assignedSlot;
        if (t) return t;
        if (e.parentElement) return e.parentElement;
        let n = e.getRootNode();
        return (0, r.Ng)(n) ? n.host : null;
      })(t)
    ) {
      let n = t !== e,
        i = "slot" === (0, r.mq)(t);
      if (
        t.hasAttribute("inert") ||
        (n &&
          "details" === (0, r.mq)(t) &&
          !t.open &&
          !(function (e, t) {
            let n = u(t);
            return !!n && (e === n || (0, o.gR)(n, e));
          })(e, t)) ||
        t.hasAttribute("hidden") ||
        (!i &&
          !(function (e, t) {
            let n = (0, r.L9)(e);
            return t ? "none" !== n.display : (0, l.J9)(e, n);
          })(t, n))
      )
        return !1;
    }
    return !0;
  }
  function a(e) {
    let t = e.tabIndex;
    if (t < 0) {
      let t = (0, r.mq)(e);
      if (
        "details" === t ||
        "audio" === t ||
        "video" === t ||
        ((0, r.sb)(e) && e.isContentEditable)
      )
        return 0;
    }
    return t;
  }
  function f(e) {
    return "input" !== (0, r.mq)(e) ? null : "radio" === e.type && "" !== e.name ? e : null;
  }
  function d(e) {
    if ((0, r.sb)(e) && "slot" === (0, r.mq)(e)) {
      let t = e.assignedElements({ flatten: !0 });
      if (t.length > 0) return t;
    }
    return (0, r.sb)(e) && e.shadowRoot
      ? Array.from(e.shadowRoot.children)
      : Array.from(e.children);
  }
  function p(e) {
    return c(e) && a(e) >= 0;
  }
  function g(e) {
    let t = [];
    return (
      !(function e(t, n) {
        d(t).forEach((t) => {
          (s(t) && n.push(t), e(t, n));
        });
      })(e, t),
      t.filter(c)
    );
  }
  function h(e) {
    let t = g(e);
    return t.filter(
      (e) =>
        a(e) >= 0 &&
        (function (e, t) {
          let n = f(e);
          if (!n) return !0;
          let r = t.find((e) => {
            let t = f(e);
            return t?.name === n.name && t.form === n.form && t.checked;
          });
          return r
            ? r === n
            : t.find((e) => {
                let t = f(e);
                return t?.name === n.name && t.form === n.form;
              }) === n;
        })(e, t),
    );
  }
  function m(e, t) {
    let n = h(e),
      r = n.length;
    if (0 === r) return;
    let l = (0, o.RS)((0, i.R)(e)),
      u = n.indexOf(l);
    return n[-1 === u ? (1 === t ? 0 : r - 1) : u + t];
  }
  function v(e) {
    return m((0, i.R)(e).body, 1) || e;
  }
  function y(e) {
    return m((0, i.R)(e).body, -1) || e;
  }
  function b(e, t) {
    if (!e) return null;
    let n = h((0, i.R)(e).body),
      r = n.length;
    if (0 === r) return null;
    let o = n.indexOf(e);
    return -1 === o ? null : n[(o + t + r) % r];
  }
  function E(e) {
    return b(e, 1);
  }
  function x(e) {
    return b(e, -1);
  }
  function w(e, t) {
    let n = t || e.currentTarget,
      r = e.relatedTarget;
    return !r || !(0, o.gR)(n, r);
  }
  function R(e) {
    h(e).forEach((e) => {
      ((e.dataset.tabindex = e.getAttribute("tabindex") || ""), e.setAttribute("tabindex", "-1"));
    });
  }
  function T(e) {
    let t = [];
    (!(function e(t, n, i) {
      d(t).forEach((t) => {
        ((0, r.sb)(t) && t.matches(n) && i.push(t), e(t, n, i));
      });
    })(e, "[data-tabindex]", t),
      t.forEach((e) => {
        let t = e.dataset.tabindex;
        (delete e.dataset.tabindex,
          t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex"));
      }));
  }
};
export default factory;
