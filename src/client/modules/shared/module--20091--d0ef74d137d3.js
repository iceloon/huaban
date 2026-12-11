// Webpack 20091
const factory = (e, t, r) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    formatUrl: function () {
      return i;
    },
    formatWithValidation: function () {
      return l;
    },
    urlObjectKeys: function () {
      return c;
    },
  };
  for (var o in n) Object.defineProperty(t, o, { enumerable: !0, get: n[o] });
  let a = r(66388)._(r(31393)),
    u = /https?|ftp|gopher|file/;
  function i(e) {
    let { auth: t, hostname: r } = e,
      n = e.protocol || "",
      o = e.pathname || "",
      i = e.hash || "",
      c = e.query || "",
      l = !1;
    ((t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
      e.host
        ? (l = t + e.host)
        : r && ((l = t + (~r.indexOf(":") ? `[${r}]` : r)), e.port && (l += ":" + e.port)),
      c && "object" == typeof c && (c = String(a.urlQueryToSearchParams(c))));
    let s = e.search || (c && `?${c}`) || "";
    return (
      n && !n.endsWith(":") && (n += ":"),
      e.slashes || ((!n || u.test(n)) && !1 !== l)
        ? ((l = "//" + (l || "")), o && "/" !== o[0] && (o = "/" + o))
        : l || (l = ""),
      i && "#" !== i[0] && (i = "#" + i),
      s && "?" !== s[0] && (s = "?" + s),
      (o = o.replace(/[?#]/g, encodeURIComponent)),
      (s = s.replace("#", "%23")),
      `${n}${l}${o}${s}${i}`
    );
  }
  let c = [
    "auth",
    "hash",
    "host",
    "hostname",
    "href",
    "path",
    "pathname",
    "port",
    "protocol",
    "query",
    "search",
    "slashes",
  ];
  function l(e) {
    return i(e);
  }
};
export default factory;
