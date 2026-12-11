// Webpack 65880
const factory = (e, t, n) => {
  n.d(t, {
    $O: () => w,
    $S: () => H,
    Au: () => C,
    Be: () => l,
    Bj: () => g,
    Ct: () => y,
    Dl: () => m,
    ER: () => q,
    Eb: () => D,
    F7: () => P,
    Fk: () => K,
    Fn: () => p,
    G1: () => A,
    G8: () => R,
    Hi: () => L,
    Il: () => et,
    KB: () => O,
    Kn: () => E,
    LK: () => N,
    MB: () => ea,
    Mu: () => s,
    Ny: () => z,
    Pw: () => _,
    Rl: () => a,
    TL: () => er,
    Tx: () => U,
    Uy: () => k,
    WN: () => ee,
    YA: () => V,
    Zm: () => F,
    _L: () => j,
    _z: () => b,
    aC: () => h,
    bS: () => Y,
    cU: () => I,
    dR: () => B,
    dZ: () => ei,
    db: () => Z,
    em: () => J,
    f2: () => T,
    fU: () => eo,
    fs: () => v,
    gP: () => x,
    hH: () => W,
    lo: () => X,
    m9: () => G,
    mI: () => eu,
    nA: () => c,
    pY: () => d,
    q0: () => es,
    qF: () => Q,
    qm: () => M,
    rk: () => S,
    rt: () => $,
    tB: () => u,
    wA: () => f,
    xY: () => en,
  });
  var r = n(74593),
    i = n(31711),
    o = n(68056);
  function a(e, t) {
    return new e({ type: "string", ...o.A2(t) });
  }
  function s(e, t) {
    return new e({
      type: "string",
      format: "email",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function u(e, t) {
    return new e({ type: "string", format: "guid", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function l(e, t) {
    return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function c(e, t) {
    return new e({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: !1,
      version: "v4",
      ...o.A2(t),
    });
  }
  function d(e, t) {
    return new e({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: !1,
      version: "v6",
      ...o.A2(t),
    });
  }
  function f(e, t) {
    return new e({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: !1,
      version: "v7",
      ...o.A2(t),
    });
  }
  function p(e, t) {
    return new e({ type: "string", format: "url", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function h(e, t) {
    return new e({
      type: "string",
      format: "emoji",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function m(e, t) {
    return new e({
      type: "string",
      format: "nanoid",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function v(e, t) {
    return new e({ type: "string", format: "cuid", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function g(e, t) {
    return new e({
      type: "string",
      format: "cuid2",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function y(e, t) {
    return new e({ type: "string", format: "ulid", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function _(e, t) {
    return new e({ type: "string", format: "xid", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function b(e, t) {
    return new e({
      type: "string",
      format: "ksuid",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function z(e, t) {
    return new e({ type: "string", format: "ipv4", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function w(e, t) {
    return new e({ type: "string", format: "ipv6", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function k(e, t) {
    return new e({
      type: "string",
      format: "cidrv4",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function x(e, t) {
    return new e({
      type: "string",
      format: "cidrv6",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function $(e, t) {
    return new e({
      type: "string",
      format: "base64",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function I(e, t) {
    return new e({
      type: "string",
      format: "base64url",
      check: "string_format",
      abort: !1,
      ...o.A2(t),
    });
  }
  function O(e, t) {
    return new e({ type: "string", format: "e164", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function S(e, t) {
    return new e({ type: "string", format: "jwt", check: "string_format", abort: !1, ...o.A2(t) });
  }
  function A(e, t) {
    return new e({
      type: "string",
      format: "datetime",
      check: "string_format",
      offset: !1,
      local: !1,
      precision: null,
      ...o.A2(t),
    });
  }
  function Z(e, t) {
    return new e({ type: "string", format: "date", check: "string_format", ...o.A2(t) });
  }
  function E(e, t) {
    return new e({
      type: "string",
      format: "time",
      check: "string_format",
      precision: null,
      ...o.A2(t),
    });
  }
  function T(e, t) {
    return new e({ type: "string", format: "duration", check: "string_format", ...o.A2(t) });
  }
  function P(e, t) {
    return new e({ type: "number", checks: [], ...o.A2(t) });
  }
  function N(e, t) {
    return new e({
      type: "number",
      check: "number_format",
      abort: !1,
      format: "safeint",
      ...o.A2(t),
    });
  }
  function j(e, t) {
    return new e({ type: "boolean", ...o.A2(t) });
  }
  function J(e) {
    return new e({ type: "unknown" });
  }
  function R(e, t) {
    return new e({ type: "never", ...o.A2(t) });
  }
  function C(e, t) {
    return new r.sm({ check: "less_than", ...o.A2(t), value: e, inclusive: !1 });
  }
  function F(e, t) {
    return new r.sm({ check: "less_than", ...o.A2(t), value: e, inclusive: !0 });
  }
  function U(e, t) {
    return new r.J_({ check: "greater_than", ...o.A2(t), value: e, inclusive: !1 });
  }
  function M(e, t) {
    return new r.J_({ check: "greater_than", ...o.A2(t), value: e, inclusive: !0 });
  }
  function L(e, t) {
    return new r.Jk({ check: "multiple_of", ...o.A2(t), value: e });
  }
  function D(e, t) {
    return new r.Yk({ check: "max_length", ...o.A2(t), maximum: e });
  }
  function G(e, t) {
    return new r.Kk({ check: "min_length", ...o.A2(t), minimum: e });
  }
  function V(e, t) {
    return new r.RM({ check: "length_equals", ...o.A2(t), length: e });
  }
  function K(e, t) {
    return new r.DG({ check: "string_format", format: "regex", ...o.A2(t), pattern: e });
  }
  function W(e) {
    return new r.NI({ check: "string_format", format: "lowercase", ...o.A2(e) });
  }
  function Q(e) {
    return new r.kH({ check: "string_format", format: "uppercase", ...o.A2(e) });
  }
  function B(e, t) {
    return new r.Tt({ check: "string_format", format: "includes", ...o.A2(t), includes: e });
  }
  function H(e, t) {
    return new r.J({ check: "string_format", format: "starts_with", ...o.A2(t), prefix: e });
  }
  function q(e, t) {
    return new r.E6({ check: "string_format", format: "ends_with", ...o.A2(t), suffix: e });
  }
  function Y(e) {
    return new r.v$({ check: "overwrite", tx: e });
  }
  function X(e) {
    return Y((t) => t.normalize(e));
  }
  function ee() {
    return Y((e) => e.trim());
  }
  function et() {
    return Y((e) => e.toLowerCase());
  }
  function en() {
    return Y((e) => e.toUpperCase());
  }
  function er() {
    return Y((e) => o.Yv(e));
  }
  function ei(e, t, n) {
    return new e({ type: "array", element: t, ...o.A2(n) });
  }
  function eo(e, t, n) {
    return new e({ type: "custom", check: "custom", fn: t, ...o.A2(n) });
  }
  function ea(e, t) {
    var n, i;
    let a,
      s =
        ((n = (t) => (
          (t.addIssue = (e) => {
            "string" == typeof e
              ? t.issues.push(o.sn(e, t.value, s._zod.def))
              : (e.fatal && (e.continue = !1),
                e.code ?? (e.code = "custom"),
                e.input ?? (e.input = t.value),
                e.inst ?? (e.inst = s),
                e.continue ?? (e.continue = !s._zod.def.abort),
                t.issues.push(o.sn(e)));
          }),
          e(t.value, t)
        )),
        (i = t),
        ((a = new r.QP({ check: "custom", ...o.A2(i) }))._zod.check = n),
        a);
    return s;
  }
  function es(e) {
    let t = new r.QP({ check: "describe" });
    return (
      (t._zod.onattach = [
        (t) => {
          let n = i.fd.get(t) ?? {};
          i.fd.add(t, { ...n, description: e });
        },
      ]),
      (t._zod.check = () => {}),
      t
    );
  }
  function eu(e) {
    let t = new r.QP({ check: "meta" });
    return (
      (t._zod.onattach = [
        (t) => {
          let n = i.fd.get(t) ?? {};
          i.fd.add(t, { ...n, ...e });
        },
      ]),
      (t._zod.check = () => {}),
      t
    );
  }
};
export default factory;
