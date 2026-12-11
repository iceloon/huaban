// Webpack 60772
const factory = (e, t, r) => {
  "use strict";
  var s = r(92619).Buffer;
  let i = void 0 !== s,
    n =
      /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/,
    o =
      /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
  function a(e, t, r) {
    (null == r && null !== t && "object" == typeof t && ((r = t), (t = void 0)),
      i && s.isBuffer(e) && (e = e.toString()),
      e && 65279 === e.charCodeAt(0) && (e = e.slice(1)));
    let a = JSON.parse(e, t);
    if (null === a || "object" != typeof a) return a;
    let c = (r && r.protoAction) || "error",
      u = (r && r.constructorAction) || "error";
    if ("ignore" === c && "ignore" === u) return a;
    if ("ignore" !== c && "ignore" !== u) {
      if (!1 === n.test(e) && !1 === o.test(e)) return a;
    } else if ("ignore" !== c && "ignore" === u) {
      if (!1 === n.test(e)) return a;
    } else if (!1 === o.test(e)) return a;
    return l(a, { protoAction: c, constructorAction: u, safe: r && r.safe });
  }
  function l(e, { protoAction: t = "error", constructorAction: r = "error", safe: s } = {}) {
    let i = [e];
    for (; i.length; ) {
      let e = i;
      for (let n of ((i = []), e)) {
        if ("ignore" !== t && Object.prototype.hasOwnProperty.call(n, "__proto__")) {
          if (!0 === s) return null;
          if ("error" === t) throw SyntaxError("Object contains forbidden prototype property");
          delete n.__proto__;
        }
        if (
          "ignore" !== r &&
          Object.prototype.hasOwnProperty.call(n, "constructor") &&
          null !== n.constructor &&
          "object" == typeof n.constructor &&
          Object.prototype.hasOwnProperty.call(n.constructor, "prototype")
        ) {
          if (!0 === s) return null;
          if ("error" === r) throw SyntaxError("Object contains forbidden prototype property");
          delete n.constructor;
        }
        for (let e in n) {
          let t = n[e];
          t && "object" == typeof t && i.push(t);
        }
      }
    }
    return e;
  }
  function c(e, t, r) {
    let { stackTraceLimit: s } = Error;
    Error.stackTraceLimit = 0;
    try {
      return a(e, t, r);
    } finally {
      Error.stackTraceLimit = s;
    }
  }
  ((e.exports = c),
    (e.exports.default = c),
    (e.exports.parse = c),
    (e.exports.safeParse = function (e, t) {
      let { stackTraceLimit: r } = Error;
      Error.stackTraceLimit = 0;
      try {
        return a(e, t, { safe: !0 });
      } catch {
        return;
      } finally {
        Error.stackTraceLimit = r;
      }
    }),
    (e.exports.scan = l));
};
export default factory;
