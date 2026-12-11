// Webpack 12894
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { K: () => f, w: () => p });
  for (
    var r = {
        8: "Backspace",
        9: "Tab",
        10: "Enter",
        12: "NumLock",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        59: ";",
        61: "=",
        91: "Meta",
        92: "Meta",
        106: "*",
        107: "+",
        108: ",",
        109: "-",
        110: ".",
        111: "/",
        144: "NumLock",
        145: "ScrollLock",
        160: "Shift",
        161: "Shift",
        162: "Control",
        163: "Control",
        164: "Alt",
        165: "Alt",
        173: "-",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'",
      },
      i = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
        59: ":",
        61: "+",
        173: "_",
        186: ":",
        187: "+",
        188: "<",
        189: "_",
        190: ">",
        191: "?",
        192: "~",
        219: "{",
        220: "|",
        221: "}",
        222: '"',
      },
      o = "u" > typeof navigator && /Mac/.test(navigator.platform),
      s =
        "u" > typeof navigator &&
        /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent),
      a = 0;
    a < 10;
    a++
  )
    r[48 + a] = r[96 + a] = String(a);
  for (var a = 1; a <= 24; a++) r[a + 111] = "F" + a;
  for (var a = 65; a <= 90; a++)
    ((r[a] = String.fromCharCode(a + 32)), (i[a] = String.fromCharCode(a)));
  for (var l in r) i.hasOwnProperty(l) || (i[l] = r[l]);
  var d = n(76865);
  let c = "u" > typeof navigator && /Mac|iP(hone|[oa]d)/.test(navigator.platform),
    u = "u" > typeof navigator && /Win/.test(navigator.platform);
  function h(e, t, n = !0) {
    return (
      t.altKey && (e = "Alt-" + e),
      t.ctrlKey && (e = "Ctrl-" + e),
      t.metaKey && (e = "Meta-" + e),
      n && t.shiftKey && (e = "Shift-" + e),
      e
    );
  }
  function p(e) {
    return new d.k_({ props: { handleKeyDown: f(e) } });
  }
  function f(e) {
    let t = (function (e) {
      let t = Object.create(null);
      for (let n in e)
        t[
          (function (e) {
            let t,
              n,
              r,
              i,
              o = e.split(/-(?!$)/),
              s = o[o.length - 1];
            "Space" == s && (s = " ");
            for (let e = 0; e < o.length - 1; e++) {
              let s = o[e];
              if (/^(cmd|meta|m)$/i.test(s)) i = !0;
              else if (/^a(lt)?$/i.test(s)) t = !0;
              else if (/^(c|ctrl|control)$/i.test(s)) n = !0;
              else if (/^s(hift)?$/i.test(s)) r = !0;
              else if (/^mod$/i.test(s)) c ? (i = !0) : (n = !0);
              else throw Error("Unrecognized modifier name: " + s);
            }
            return (
              t && (s = "Alt-" + s),
              n && (s = "Ctrl-" + s),
              i && (s = "Meta-" + s),
              r && (s = "Shift-" + s),
              s
            );
          })(n)
        ] = e[n];
      return t;
    })(e);
    return function (e, n) {
      var a;
      let l =
          ("Esc" ==
            (a =
              (!(
                (o && n.metaKey && n.shiftKey && !n.ctrlKey && !n.altKey) ||
                (s && n.shiftKey && n.key && 1 == n.key.length) ||
                "Unidentified" == n.key
              ) &&
                n.key) ||
              (n.shiftKey ? i : r)[n.keyCode] ||
              n.key ||
              "Unidentified") && (a = "Escape"),
          "Del" == a && (a = "Delete"),
          "Left" == a && (a = "ArrowLeft"),
          "Up" == a && (a = "ArrowUp"),
          "Right" == a && (a = "ArrowRight"),
          "Down" == a && (a = "ArrowDown"),
          a),
        d,
        c = t[h(l, n)];
      if (c && c(e.state, e.dispatch, e)) return !0;
      if (1 == l.length && " " != l) {
        if (n.shiftKey) {
          let r = t[h(l, n, !1)];
          if (r && r(e.state, e.dispatch, e)) return !0;
        }
        if (
          (n.altKey || n.metaKey || n.ctrlKey) &&
          !(u && n.ctrlKey && n.altKey) &&
          (d = r[n.keyCode]) &&
          d != l
        ) {
          let r = t[h(d, n)];
          if (r && r(e.state, e.dispatch, e)) return !0;
        }
      }
      return !1;
    };
  }
};
export default factory;
