// Webpack 55218
const factory = (e, t, n) => {
  n.d(t, { U: () => o, a: () => i });
  var r = n(14187);
  function i(e, t, n, i) {
    var o, u, l, c, d;
    let f = (0, r.j)(a).current;
    return (
      (o = f),
      (u = e),
      (l = t),
      (c = n),
      (d = i),
      (o.refs[0] !== u || o.refs[1] !== l || o.refs[2] !== c || o.refs[3] !== d) &&
        s(f, [e, t, n, i]),
      f.callback
    );
  }
  function o(e) {
    var t, n;
    let i = (0, r.j)(a).current;
    return (
      (t = i),
      (n = e),
      (t.refs.length !== n.length || t.refs.some((e, t) => e !== n[t])) && s(i, e),
      i.callback
    );
  }
  function a() {
    return { callback: null, cleanup: null, refs: [] };
  }
  function s(e, t) {
    if (((e.refs = t), t.every((e) => null == e))) {
      e.callback = null;
      return;
    }
    e.callback = (n) => {
      if ((e.cleanup && (e.cleanup(), (e.cleanup = null)), null != n)) {
        let r = Array(t.length).fill(null);
        for (let e = 0; e < t.length; e += 1) {
          let i = t[e];
          if (null != i)
            switch (typeof i) {
              case "function": {
                let t = i(n);
                "function" == typeof t && (r[e] = t);
                break;
              }
              case "object":
                i.current = n;
            }
        }
        e.cleanup = () => {
          for (let e = 0; e < t.length; e += 1) {
            let n = t[e];
            if (null != n)
              switch (typeof n) {
                case "function": {
                  let t = r[e];
                  "function" == typeof t ? t() : n(null);
                  break;
                }
                case "object":
                  n.current = null;
              }
          }
        };
      }
    };
  }
};
export default factory;
