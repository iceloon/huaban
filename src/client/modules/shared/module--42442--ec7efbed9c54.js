// Webpack 42442
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Dc: () => u, TL: () => l, bL: () => d });
  var r,
    i = n(12115),
    o = n(47527),
    s = Object.defineProperty,
    a = (e, t) => s(e, "name", { value: t, configurable: !0 });
  function l(e) {
    let t = i.forwardRef((t, n) => {
      let { children: r, ...s } = t,
        a = null,
        l = !1,
        d = [];
      (y(r) && "function" == typeof w && (r = w(r._payload)),
        i.Children.forEach(r, (e) => {
          if (g(e)) {
            l = !0;
            let t = "child" in e.props ? e.props.child : e.props.children;
            (y(t) && "function" == typeof w && (t = w(t._payload)),
              (a = h(e, t)),
              d.push(a?.props?.children));
          } else d.push(e);
        }),
        a
          ? (a = i.cloneElement(a, void 0, d))
          : !l && 1 === i.Children.count(r) && i.isValidElement(r) && (a = r));
      let c = a ? f(a) : void 0,
        u = (0, o.s)(n, c);
      if (!a) {
        if (r || 0 === r) throw Error(l ? v(e) : x(e));
        return r;
      }
      let m = p(s, a.props ?? {});
      return (a.type !== i.Fragment && (m.ref = n ? u : c), i.cloneElement(a, m));
    });
    return ((t.displayName = `${e}.Slot`), t);
  }
  a(l, "createSlot");
  var d = l("Slot"),
    c = Symbol.for("radix.slottable");
  function u(e) {
    let t = a((e) => ("child" in e ? e.children(e.child) : e.children), "Slottable");
    return ((t.displayName = `${e}.Slottable`), (t.__radixId = c), t);
  }
  a(u, "createSlottable");
  var h = a((e, t) => {
    if ("child" in e.props) {
      let t = e.props.child;
      return i.isValidElement(t)
        ? i.cloneElement(t, void 0, e.props.children(t.props.children))
        : null;
    }
    return i.isValidElement(t) ? t : null;
  }, "getSlottableElementFromSlottable");
  function p(e, t) {
    let n = { ...t };
    for (let r in t) {
      let i = e[r],
        o = t[r];
      /^on[A-Z]/.test(r)
        ? i && o
          ? (n[r] = (...e) => {
              let t = o(...e);
              return (i(...e), t);
            })
          : i && (n[r] = i)
        : "style" === r
          ? (n[r] = { ...i, ...o })
          : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "));
    }
    return { ...e, ...n };
  }
  function f(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
      n = t && "isReactWarning" in t && t.isReactWarning;
    return n
      ? e.ref
      : (n =
            (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) &&
            "isReactWarning" in t &&
            t.isReactWarning)
        ? e.props.ref
        : e.props.ref || e.ref;
  }
  function g(e) {
    return (
      i.isValidElement(e) &&
      "function" == typeof e.type &&
      "__radixId" in e.type &&
      e.type.__radixId === c
    );
  }
  (a(p, "mergeProps"), a(f, "getElementRef"), a(g, "isSlottable"));
  var m = Symbol.for("react.lazy");
  function y(e) {
    return (
      null != e &&
      "object" == typeof e &&
      "$$typeof" in e &&
      e.$$typeof === m &&
      "_payload" in e &&
      b(e._payload)
    );
  }
  function b(e) {
    return "object" == typeof e && null !== e && "then" in e;
  }
  (a(y, "isLazyComponent"), a(b, "isPromiseLike"));
  var x = a(
      (e) =>
        `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
      "createSlotError",
    ),
    v = a(
      (e) =>
        `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
      "createSlottableError",
    ),
    w = (r || (r = n.t(i, 2)))[" use ".trim().toString()];
};
export default factory;
