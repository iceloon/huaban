// Webpack 29722
const factory = (e, o, r) => {
  function t() {
    for (var e, o, r = 0, t = "", s = arguments.length; r < s; r++)
      (e = arguments[r]) &&
        (o = (function e(o) {
          var r,
            t,
            s = "";
          if ("string" == typeof o || "number" == typeof o) s += o;
          else if ("object" == typeof o)
            if (Array.isArray(o)) {
              var l = o.length;
              for (r = 0; r < l; r++) o[r] && (t = e(o[r])) && (s && (s += " "), (s += t));
            } else for (t in o) o[t] && (s && (s += " "), (s += t));
          return s;
        })(e)) &&
        (t && (t += " "), (t += o));
    return t;
  }
  r.d(o, { $: () => t, A: () => s });
  let s = t;
};
export default factory;
