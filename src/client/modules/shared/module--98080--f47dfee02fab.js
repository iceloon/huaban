// Webpack 98080
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    HTML_LIMITED_BOT_UA_RE: function () {
      return u.HTML_LIMITED_BOT_UA_RE;
    },
    HTML_LIMITED_BOT_UA_RE_STRING: function () {
      return o;
    },
    getBotType: function () {
      return c;
    },
    isBot: function () {
      return s;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(24382),
    l = /Googlebot(?!-)|Googlebot$/i,
    o = u.HTML_LIMITED_BOT_UA_RE.source;
  function i(e) {
    return u.HTML_LIMITED_BOT_UA_RE.test(e);
  }
  function s(e) {
    return l.test(e) || i(e);
  }
  function c(e) {
    return l.test(e) ? "dom" : i(e) ? "html" : void 0;
  }
};
export default factory;
