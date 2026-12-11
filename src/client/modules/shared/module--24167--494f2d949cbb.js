// Webpack 24167
const factory = (e, t, n) => {
  "use strict";
  let r, i, o;
  n.d(t, {
    RB: () => Z,
    qS: () => Q,
    Sm: () => F,
    _V: () => $,
    Qn: () => W,
    K4: () => ee,
    f6: () => eb,
    ZA: () => X,
    Q7: () => T,
    DM: () => e7,
    xl: () => e2,
    l: () => j,
    as: () => eM,
    TF: () => L,
    vq: () => w,
    zK: () => ep,
    vA: () => E,
    Z1: () => _,
    oI: () => A,
    sw: () => eH,
    D6: () => eK,
    oE: () => b,
    sg: () => O,
    Qq: () => y,
    ZJ: () => eY,
    h6: () => P,
    hd: () => D,
    J2: () => eu,
    Xz: () => ef,
    C$: () => eq,
    zM: () => eN,
    _9: () => eU,
    Gw: () => N,
    xp: () => R,
    AQ: () => eL,
    SB: () => eD,
    HE: () => ez,
    uu: () => e$,
    Zo: () => eO,
    MT: () => ej,
    g5: () => es,
    mQ: () => eo,
    Fg: () => en,
    O9: () => e6,
    n4: () => p,
    Ao: () => eg,
    xy: () => eX,
    HV: () => x,
    Cc: () => et,
    _H: () => eh,
    Og: () => S,
    wq: () => v,
    ww: () => ei,
    lQ: () => C,
    iA: () => ed,
    _e: () => ec,
    w$: () => ea,
    Ic: () => el,
    il: () => I,
    lF: () => a,
    Sh: () => er,
    yC: () => e3,
    Yz: () => eB,
    dQ: () => eW,
    yy: () => M,
    rb: () => eR,
    Ky: () => eF,
    pN: () => e8,
    nF: () => g,
    Uo: () => e1,
    sb: () => m,
    NF: () => U,
    fb: () => eA,
    mc: () => te,
  });
  let s = "__TLDRAW_LIBRARY_VERSIONS__";
  function a(e, t, n) {
    if (!e || !t || !n)
      throw Error("Missing name/version/module system in built version of tldraw library");
    let r = (function () {
      if (globalThis[s]) return globalThis[s];
      let e = { versions: [], didWarn: !1, scheduledNotice: null };
      return (
        Object.defineProperty(globalThis, s, {
          value: e,
          writable: !1,
          configurable: !1,
          enumerable: !1,
        }),
        e
      );
    })();
    if (
      !(
        (function () {
          try {
            return !1;
          } catch {
            return !1;
          }
        })() && r.versions.some((r) => r.name === e && r.version === t && r.modules === n)
      ) &&
      (r.versions.push({ name: e, version: t, modules: n }), !r.scheduledNotice)
    )
      try {
        r.scheduledNotice = setTimeout(() => {
          ((r.scheduledNotice = null), l(r));
        }, 100);
      } catch {
        l(r);
      }
  }
  function l(e) {
    if (!e.versions.length || e.didWarn) return;
    let t = e.versions.sort((e, t) => d(e.version, t.version)),
      n = t[t.length - 1].version,
      r = new Set(),
      i = new Map();
    for (let e of t) {
      if (i.has(e.name)) {
        (r.delete(e.name), h(i, e.name, new Set()).add(e.version));
        continue;
      }
      e.version === n ? r.add(e.name) : (r.delete(e.name), h(i, e.name, new Set()).add(e.version));
    }
    if (i.size > 0) {
      (console.log(
        [
          `${u("[tldraw]", ["bold", "bgRed", "textWhite"])} ${u("You have multiple versions of tldraw libraries installed. This can lead to bugs and unexpected behavior.", ["textRed", "bold"])}`,
          "",
          `The latest version you have installed is ${u(`v${n}`, ["bold", "textBlue"])}. The following libraries are on the latest version:`,
          ...Array.from(r, (e) => `  • ✅ ${u(e, ["bold"])}`),
          "",
          "The following libraries are not on the latest version, or have multiple versions installed:",
          ...Array.from(i, ([e, t]) => {
            let r = Array.from(t)
              .sort(d)
              .map((e) => u(`v${e}`, e === n ? ["textGreen"] : ["textRed"]));
            return `  • ❌ ${u(e, ["bold"])} (${r.join(", ")})`;
          }),
        ].join("\n"),
      ),
        (e.didWarn = !0));
      return;
    }
    let o = new Map();
    for (let e of t) h(o, e.name, { version: e.version, modules: [] }).modules.push(e.modules);
    let s = new Map();
    for (let [e, t] of o) t.modules.length > 1 && s.set(e, t);
    if (s.size > 0) {
      (console.log(
        [
          `${u("[tldraw]", ["bold", "bgRed", "textWhite"])} ${u("You have multiple instances of some tldraw libraries active. This can lead to bugs and unexpected behavior. ", ["textRed", "bold"])}`,
          "",
          "This usually means that your bundler is misconfigured, and is importing the same library multiple times - usually once as an ES Module, and once as a CommonJS module.",
          "",
          "The following libraries have been imported multiple times:",
          ...Array.from(s, ([e, t]) => {
            let n = t.modules
              .map((e, t) =>
                "esm" === e ? `      ${t + 1}. ES Modules` : `      ${t + 1}. CommonJS`,
              )
              .join("\n");
            return `  • ❌ ${u(e, ["bold"])} v${t.version}: 
${n}`;
          }),
          "",
          "You should configure your bundler to only import one version of each library.",
        ].join("\n"),
      ),
        (e.didWarn = !0));
      return;
    }
  }
  function d(e, t) {
    let n = e.match(/^(\d+)\.(\d+)\.(\d+)(?:-(\w+))?$/),
      r = t.match(/^(\d+)\.(\d+)\.(\d+)(?:-(\w+))?$/);
    return n && r
      ? n[1] !== r[1]
        ? Number(n[1]) - Number(r[1])
        : n[2] !== r[2]
          ? Number(n[2]) - Number(r[2])
          : n[3] !== r[3]
            ? Number(n[3]) - Number(r[3])
            : n[4] && r[4]
              ? n[4].localeCompare(r[4])
              : n[4]
                ? 1
                : r[4]
                  ? -1
                  : 0
      : e.localeCompare(t);
  }
  let c = {
    bold: "1",
    textBlue: "94",
    textRed: "31",
    textGreen: "32",
    bgRed: "41",
    textWhite: "97",
  };
  function u(e, t = []) {
    return `\x1b[${t.map((e) => c[e]).join(";")}m${e}\x1b[m`;
  }
  function h(e, t, n) {
    return e.has(t) ? e.get(t) : (e.set(t, n), n);
  }
  var p = n(94449),
    f = n(99017),
    g = n(71645),
    m = n(96116);
  function y(e, t) {
    let n = [];
    r: for (let r of e) {
      for (let e of n) if (t ? t(r, e) : r === e) continue r;
      n.push(r);
    }
    return n;
  }
  function b(e) {
    return e.filter((e) => null != e);
  }
  function x(e) {
    return e[e.length - 1];
  }
  function v(e, t) {
    let n,
      r = 1 / 0;
    for (let i of e) {
      let e = t(i);
      e < r && ((n = i), (r = e));
    }
    return n;
  }
  function w(e, t) {
    if (e === t) return !0;
    if (e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (!Object.is(e[n], t[n])) return !1;
    return !0;
  }
  function S(e, t, n) {
    let r = new Set(t.map((t) => t[e])),
      i = [];
    for (let t of n) r.has(t[e]) || i.push(t);
    for (let e of t) i.push(e);
    return i;
  }
  function k(e) {
    let t = (...n) => {
      try {
        return e(...n);
      } catch (e) {
        throw (e instanceof Error && Error.captureStackTrace && Error.captureStackTrace(e, t), e);
      }
    };
    return t;
  }
  function C() {}
  let T = {
    ok: (e) => ({ ok: !0, value: e }),
    err: (e) => ({ ok: !1, error: e }),
    all: (e) =>
      e.every((e) => e.ok) ? T.ok(e.map((e) => e.value)) : T.err(e.find((e) => !e.ok)?.error),
  };
  function P(e, t) {
    let n = t && e && "object" == typeof e && t in e ? e[t] : e;
    throw Error(`Unknown switch case ${n}`);
  }
  let E = k((e, t) => {
      if (!e) throw Error(t || "Assertion Error");
    }),
    _ = k((e, t) => {
      if (null == e) throw Error(t ?? "value must be defined");
      return e;
    });
  function I() {
    let e, t;
    return Object.assign(
      new Promise((n, r) => {
        ((e = n), (t = r));
      }),
      { resolve: e, reject: t },
    );
  }
  function M(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  function A(...e) {
    if (2 === e.length) {
      let [t, n] = e;
      n.addInitializer(function () {
        E(Reflect.isExtensible(this), "Cannot bind to a non-extensible class.");
        let e = t.bind(this);
        E(
          Reflect.defineProperty(this, n.name, { value: e, writable: !0, configurable: !0 }),
          "Cannot bind a non-configurable class method.",
        );
      });
    } else {
      let [t, n, r] = e;
      if (!r || "function" != typeof r.value)
        throw TypeError(`Only methods can be decorated with @bind. <${n}> is not a method!`);
      return {
        configurable: !0,
        get() {
          let e = r.value.bind(this);
          return (Object.defineProperty(this, n, { value: e, configurable: !0, writable: !0 }), e);
        },
      };
    }
  }
  class j {
    items = new WeakMap();
    get(e, t) {
      return (this.items.has(e) || this.items.set(e, t(e)), this.items.get(e));
    }
  }
  function O(e, t) {
    let n,
      r = (...r) => (
        n ||
          ((n = {}).promise = new Promise((e, t) => {
            ((n.resolve = e), (n.reject = t));
          })),
        clearTimeout(n.timeout),
        (n.latestArgs = r),
        (n.timeout = setTimeout(() => {
          let t = n;
          n = void 0;
          try {
            t.resolve(e(...t.latestArgs));
          } catch (e) {
            t.reject(e);
          }
        }, t)),
        n.promise
      );
    return (
      (r.cancel = () => {
        if (!n) return;
        clearTimeout(n.timeout);
        let e = n;
        ((n = void 0), e.promise.catch(C), e.reject(Error("Debounced function was cancelled")));
      }),
      r
    );
  }
  let z = new WeakMap();
  function L(e, t) {
    if ("object" != typeof e || null === e) return;
    let n = z.get(e);
    (n || ((n = { tags: {}, extras: {} }), z.set(e, n)),
      t.tags && (n.tags = { ...n.tags, ...t.tags }),
      t.extras && (n.extras = { ...n.extras, ...t.extras }));
  }
  async function D(e, t) {
    return window.fetch(e, { referrerPolicy: "strict-origin-when-cross-origin", ...t });
  }
  function $(e, t) {
    let n = new window.Image(e, t);
    return ((n.referrerPolicy = "strict-origin-when-cross-origin"), n);
  }
  class F {
    static async urlToArrayBuffer(e) {
      let t = await D(e);
      return await t.arrayBuffer();
    }
    static async urlToBlob(e) {
      let t = await D(e);
      return await t.blob();
    }
    static async urlToDataUrl(e) {
      if (e.startsWith("data:")) return e;
      let t = await F.urlToBlob(e);
      return await F.blobToDataUrl(t);
    }
    static async blobToDataUrl(e) {
      return await new Promise((t, n) => {
        if (e) {
          let r = new FileReader();
          ((r.onload = () => t(r.result)),
            (r.onerror = (e) => n(e)),
            (r.onabort = (e) => n(e)),
            r.readAsDataURL(e));
        }
      });
    }
    static async blobToText(e) {
      return await new Promise((t, n) => {
        if (e) {
          let r = new FileReader();
          ((r.onload = () => t(r.result)),
            (r.onerror = (e) => n(e)),
            (r.onabort = (e) => n(e)),
            r.readAsText(e));
        }
      });
    }
    static rewriteMimeType(e, t) {
      return e.type === t
        ? e
        : e instanceof File
          ? new File([e], e.name, { type: t })
          : new Blob([e], { type: t });
    }
  }
  function R(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = ((t << 5) - t + e.charCodeAt(n)) | 0;
    return t + "";
  }
  function N(e) {
    let t = new DataView(e),
      n = 0;
    for (let e = 0; e < t.byteLength; e++) n = ((n << 5) - n + t.getUint8(e)) | 0;
    return n + "";
  }
  let B = globalThis.crypto,
    H = function (e = 21) {
      var t;
      ((t = e -= 0),
        !r || r.length < t
          ? ((r = new Uint8Array(128 * t)), B.getRandomValues(r), (i = 0))
          : i + t > r.length && (B.getRandomValues(r), (i = 0)),
        (i += t));
      let n = "";
      for (let t = i - e; t < i; t++)
        n += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[63 & r[t]];
      return n;
    };
  function U(e) {
    return H(e);
  }
  class W {
    constructor(e) {
      this.maxSize = e;
    }
    maxSize;
    map = new Map();
    get(e) {
      if (!this.map.has(e)) return;
      let t = this.map.get(e);
      return (this.map.delete(e), this.map.set(e, t), t);
    }
    set(e, t) {
      (this.map.has(e) && this.map.delete(e),
        this.map.set(e, t),
        this.map.size > this.maxSize && this.map.delete(this.map.keys().next().value));
    }
    has(e) {
      return this.map.has(e);
    }
    delete(e) {
      return this.map.delete(e);
    }
    get size() {
      return this.map.size;
    }
  }
  var Y = n(92619).Buffer;
  function K(e, t) {
    let n = 0;
    for (; e[t + n]; ) n += e[t + n] + 1;
    return n + 1;
  }
  let V = [
    0, 0x77073096, 0xee0e612c, 0x990951ba, 0x76dc419, 0x706af48f, 0xe963a535, 0x9e6495a3, 0xedb8832,
    0x79dcb8a4, 0xe0d5e91e, 0x97d2d988, 0x9b64c2b, 0x7eb17cbd, 0xe7b82d07, 0x90bf1d91, 0x1db71064,
    0x6ab020f2, 0xf3b97148, 0x84be41de, 0x1adad47d, 0x6ddde4eb, 0xf4d4b551, 0x83d385c7, 0x136c9856,
    0x646ba8c0, 0xfd62f97a, 0x8a65c9ec, 0x14015c4f, 0x63066cd9, 0xfa0f3d63, 0x8d080df5, 0x3b6e20c8,
    0x4c69105e, 0xd56041e4, 0xa2677172, 0x3c03e4d1, 0x4b04d447, 0xd20d85fd, 0xa50ab56b, 0x35b5a8fa,
    0x42b2986c, 0xdbbbc9d6, 0xacbcf940, 0x32d86ce3, 0x45df5c75, 0xdcd60dcf, 0xabd13d59, 0x26d930ac,
    0x51de003a, 0xc8d75180, 0xbfd06116, 0x21b4f4b5, 0x56b3c423, 0xcfba9599, 0xb8bda50f, 0x2802b89e,
    0x5f058808, 0xc60cd9b2, 0xb10be924, 0x2f6f7c87, 0x58684c11, 0xc1611dab, 0xb6662d3d, 0x76dc4190,
    0x1db7106, 0x98d220bc, 0xefd5102a, 0x71b18589, 0x6b6b51f, 0x9fbfe4a5, 0xe8b8d433, 0x7807c9a2,
    0xf00f934, 0x9609a88e, 0xe10e9818, 0x7f6a0dbb, 0x86d3d2d, 0x91646c97, 0xe6635c01, 0x6b6b51f4,
    0x1c6c6162, 0x856530d8, 0xf262004e, 0x6c0695ed, 0x1b01a57b, 0x8208f4c1, 0xf50fc457, 0x65b0d9c6,
    0x12b7e950, 0x8bbeb8ea, 0xfcb9887c, 0x62dd1ddf, 0x15da2d49, 0x8cd37cf3, 0xfbd44c65, 0x4db26158,
    0x3ab551ce, 0xa3bc0074, 0xd4bb30e2, 0x4adfa541, 0x3dd895d7, 0xa4d1c46d, 0xd3d6f4fb, 0x4369e96a,
    0x346ed9fc, 0xad678846, 0xda60b8d0, 0x44042d73, 0x33031de5, 0xaa0a4c5f, 0xdd0d7cc9, 0x5005713c,
    0x270241aa, 0xbe0b1010, 0xc90c2086, 0x5768b525, 0x206f85b3, 0xb966d409, 0xce61e49f, 0x5edef90e,
    0x29d9c998, 0xb0d09822, 0xc7d7a8b4, 0x59b33d17, 0x2eb40d81, 0xb7bd5c3b, 0xc0ba6cad, 0xedb88320,
    0x9abfb3b6, 0x3b6e20c, 0x74b1d29a, 0xead54739, 0x9dd277af, 0x4db2615, 0x73dc1683, 0xe3630b12,
    0x94643b84, 0xd6d6a3e, 0x7a6a5aa8, 0xe40ecf0b, 0x9309ff9d, 0xa00ae27, 0x7d079eb1, 0xf00f9344,
    0x8708a3d2, 0x1e01f268, 0x6906c2fe, 0xf762575d, 0x806567cb, 0x196c3671, 0x6e6b06e7, 0xfed41b76,
    0x89d32be0, 0x10da7a5a, 0x67dd4acc, 0xf9b9df6f, 0x8ebeeff9, 0x17b7be43, 0x60b08ed5, 0xd6d6a3e8,
    0xa1d1937e, 0x38d8c2c4, 0x4fdff252, 0xd1bb67f1, 0xa6bc5767, 0x3fb506dd, 0x48b2364b, 0xd80d2bda,
    0xaf0a1b4c, 0x36034af6, 0x41047a60, 0xdf60efc3, 0xa867df55, 0x316e8eef, 0x4669be79, 0xcb61b38c,
    0xbc66831a, 0x256fd2a0, 0x5268e236, 0xcc0c7795, 0xbb0b4703, 0x220216b9, 0x5505262f, 0xc5ba3bbe,
    0xb2bd0b28, 0x2bb45a92, 0x5cb36a04, 0xc2d7ffa7, 0xb5d0cf31, 0x2cd99e8b, 0x5bdeae1d, 0x9b64c2b0,
    0xec63f226, 0x756aa39c, 0x26d930a, 0x9c0906a9, 0xeb0e363f, 0x72076785, 0x5005713, 0x95bf4a82,
    0xe2b87a14, 0x7bb12bae, 0xcb61b38, 0x92d28e9b, 0xe5d5be0d, 0x7cdcefb7, 0xbdbdf21, 0x86d3d2d4,
    0xf1d4e242, 0x68ddb3f8, 0x1fda836e, 0x81be16cd, 0xf6b9265b, 0x6fb077e1, 0x18b74777, 0x88085ae6,
    0xff0f6a70, 0x66063bca, 0x11010b5c, 0x8f659eff, 0xf862ae69, 0x616bffd3, 0x166ccf45, 0xa00ae278,
    0xd70dd2ee, 0x4e048354, 0x3903b3c2, 0xa7672661, 0xd06016f7, 0x4969474d, 0x3e6e77db, 0xaed16a4a,
    0xd9d65adc, 0x40df0b66, 936918e3, 0xa9bcae53, 0xdebb9ec5, 0x47b2cf7f, 0x30b5ffe9, 0xbdbdf21c,
    0xcabac28a, 0x53b39330, 0x24b4a3a6, 0xbad03605, 0xcdd70693, 0x54de5729, 0x23d967bf, 0xb3667a2e,
    0xc4614ab8, 0x5d681b02, 0x2a6f2b94, 0xb40bbe37, 0xc30c8ea1, 0x5a05df1b, 0x2d02ef8d,
  ];
  "u" > typeof Int32Array && (V = new Int32Array(V));
  class X {
    static isPng(e, t) {
      return (
        (137 === e.getUint8(t + 0) &&
          80 === e.getUint8(t + 1) &&
          78 === e.getUint8(t + 2) &&
          71 === e.getUint8(t + 3) &&
          13 === e.getUint8(t + 4) &&
          10 === e.getUint8(t + 5) &&
          26 === e.getUint8(t + 6) &&
          10 === e.getUint8(t + 7)) ||
        !1
      );
    }
    static getChunkType(e, t) {
      return [
        String.fromCharCode(e.getUint8(t)),
        String.fromCharCode(e.getUint8(t + 1)),
        String.fromCharCode(e.getUint8(t + 2)),
        String.fromCharCode(e.getUint8(t + 3)),
      ].join("");
    }
    static readChunks(e, t = 0) {
      let n = {};
      if (!X.isPng(e, t)) throw Error("Not a PNG");
      for (t += 8; t <= e.buffer.byteLength; ) {
        let r = t,
          i = e.getInt32(t);
        t += 4;
        let o = X.getChunkType(e, t);
        if ("IDAT" === o && n[o]) {
          t += i + 4 + 4;
          continue;
        }
        if ("IEND" === o) break;
        ((n[o] = { start: r, dataOffset: t + 4, size: i }), (t += i + 4 + 4));
      }
      return n;
    }
    static parsePhys(e, t) {
      return { ppux: e.getUint32(t), ppuy: e.getUint32(t + 4), unit: e.getUint8(t + 8) };
    }
    static findChunk(e, t) {
      return X.readChunks(e)[t];
    }
    static setPhysChunk(e, t = 1, n) {
      let r = 46,
        i = 0,
        o = X.findChunk(e, "pHYs");
      o && ((r = o.start), (i = o.size));
      let s = X.findChunk(e, "IDAT");
      s && ((r = s.start), (i = 0));
      let a = new ArrayBuffer(21),
        l = new DataView(a);
      (l.setUint32(0, 9),
        l.setUint8(4, 112),
        l.setUint8(5, 72),
        l.setUint8(6, 89),
        l.setUint8(7, 115),
        l.setInt32(8, 2835.5 * t),
        l.setInt32(12, 2835.5 * t),
        l.setInt8(16, 1));
      let d = new Uint8Array(a.slice(4, 17));
      return (
        l.setInt32(
          17,
          ((e) => {
            let t = -1 ^ ~~void 0;
            for (let n = 0; n < e.length; n++) t = V[(t ^ e[n]) & 255] ^ (t >>> 8);
            return -1 ^ t;
          })(d),
        ),
        new Blob([e.buffer.slice(0, r), a, e.buffer.slice(r + i)], n)
      );
    }
  }
  let q = Object.freeze(["image/svg+xml"]),
    G = Object.freeze(["image/jpeg", "image/png", "image/webp"]),
    J = Object.freeze(["image/gif", "image/apng", "image/avif"]),
    Z = Object.freeze([...G, ...q, ...J]),
    Q = Object.freeze(["video/mp4", "video/webm", "video/quicktime"]);
  Object.freeze([...Z, ...Q]).join(",");
  class ee {
    static loadVideo(e, t) {
      return new Promise((n, r) => {
        let i = (t ?? document).createElement("video");
        ((i.onloadeddata = () => n(i)),
          (i.onerror = (e) => {
            (console.error(e), r(Error("Could not load video")));
          }),
          (i.crossOrigin = "anonymous"),
          (i.src = e));
      });
    }
    static async getVideoFrameAsDataUrl(e, t = 0) {
      let n = I(),
        r = !1,
        i = () => {
          if (!r)
            if (!(e.readyState >= e.HAVE_METADATA)) return;
            else ((r = !0), (e.currentTime = t));
          if (e.readyState >= e.HAVE_CURRENT_DATA) {
            let t = (e.ownerDocument ?? document).createElement("canvas");
            ((t.width = e.videoWidth), (t.height = e.videoHeight));
            let r = t.getContext("2d");
            if (!r) throw Error("Could not get 2d context");
            (r.drawImage(e, 0, 0), n.resolve(t.toDataURL()));
          }
        },
        o = (e) => {
          (console.error(e), n.reject(Error("Could not get video frame")));
        };
      (e.addEventListener("loadedmetadata", i),
        e.addEventListener("loadeddata", i),
        e.addEventListener("canplay", i),
        e.addEventListener("seeked", i),
        e.addEventListener("error", o),
        e.addEventListener("stalled", o),
        i());
      try {
        return await n;
      } finally {
        (e.removeEventListener("loadedmetadata", i),
          e.removeEventListener("loadeddata", i),
          e.removeEventListener("canplay", i),
          e.removeEventListener("seeked", i),
          e.removeEventListener("error", o),
          e.removeEventListener("stalled", o));
      }
    }
    static getImageAndDimensions(e, t) {
      return new Promise((n, r) => {
        let i = $();
        ((i.onload = () => {
          let e;
          if (i.naturalWidth) e = { w: i.naturalWidth, h: i.naturalHeight };
          else {
            let n = (t ?? document).body;
            (n.appendChild(i), (e = { w: i.clientWidth, h: i.clientHeight }), n.removeChild(i));
          }
          n({ ...e, image: i });
        }),
          (i.onerror = (e) => {
            (console.error(e), r(Error("Could not load image")));
          }),
          (i.crossOrigin = "anonymous"),
          (i.referrerPolicy = "strict-origin-when-cross-origin"),
          (i.style.visibility = "hidden"),
          (i.style.position = "absolute"),
          (i.style.opacity = "0"),
          (i.style.zIndex = "-9999"),
          (i.src = e));
      });
    }
    static async getVideoSize(e, t) {
      return ee.usingObjectURL(e, async (e) => {
        let n = await ee.loadVideo(e, t);
        return { w: n.videoWidth, h: n.videoHeight };
      });
    }
    static async getImageSize(e, t) {
      let { w: n, h: r } = await ee.usingObjectURL(e, (e) => ee.getImageAndDimensions(e, t));
      try {
        if ("image/png" === e.type) {
          let t = new DataView(await e.arrayBuffer());
          if (X.isPng(t, 0)) {
            let e = X.findChunk(t, "pHYs");
            if (e) {
              let i = X.parsePhys(t, e.dataOffset);
              if (1 === i.unit && i.ppux === i.ppuy) {
                let e = Math.round(0.0254 * i.ppux),
                  t = e / 96,
                  o = e / 72,
                  s = 1;
                if (
                  (Number.isInteger(t) && t > 1 ? (s = t) : Number.isInteger(o) && o > 1 && (s = o),
                  s > 1)
                )
                  return { w: Math.ceil(n / s), h: Math.ceil(r / s), pixelRatio: s };
              }
            }
          }
        }
      } catch (e) {
        console.error(e);
      }
      return { w: n, h: r, pixelRatio: 1 };
    }
    static async isAnimated(e) {
      if ("image/gif" === e.type)
        return (function (e) {
          let t,
            n,
            r = new Uint8Array(e),
            i = 0,
            o = 0;
          if ("GIF" !== new TextDecoder("ascii").decode(e.slice(0, 3))) return !1;
          for (
            t = 128 & r[10], n = 7 & r[10], i += 6, i += 7, i += t ? 3 * Math.pow(2, n + 1) : 0;
            o < 2 && i < r.length;

          )
            switch (r[i]) {
              case 44:
                ((o += 1),
                  (t = 128 & r[i + 9]),
                  (n = 7 & r[i + 9]),
                  (i += 10),
                  (i += t ? 3 * Math.pow(2, n + 1) : 0),
                  (i += K(r, i + 1) + 1));
                break;
              case 33:
                ((i += 2), (i += K(r, i)));
                break;
              default:
                i = r.length;
            }
          return o > 1;
        })(await e.arrayBuffer());
      if ("image/avif" === e.type) return 44 === new Uint8Array(await e.arrayBuffer())[3];
      if ("image/webp" === e.type) {
        let t;
        return (
          (t = new Uint8Array(await e.arrayBuffer())),
          !(t.length < 12) &&
            87 === t[8] &&
            69 === t[9] &&
            66 === t[10] &&
            80 === t[11] &&
            !!t &&
            !(t.length < 21) &&
            ((t[20] >> 1) & 1) == 1
        );
      }
      return (
        "image/apng" === e.type &&
        (function (e) {
          let t = new Uint8Array(e);
          if (
            !t ||
            !((void 0 !== Y && Y.isBuffer(t)) || t instanceof Uint8Array) ||
            t.length < 16 ||
            137 !== t[0] ||
            80 !== t[1] ||
            78 !== t[2] ||
            71 !== t[3] ||
            13 !== t[4] ||
            10 !== t[5] ||
            26 !== t[6] ||
            10 !== t[7]
          )
            return !1;
          function n(e, t, r, i, o = 1024) {
            if (!t) return -1;
            let s = (t = RegExp(t, "g")).source.length,
              a = new TextDecoder(),
              l = e.length;
            if ((void 0 === i && (i = l), r >= l || i <= 0 || r >= i)) return -1;
            e = e.subarray(r, i);
            let d = -1,
              c = 0,
              u = 0,
              h = "";
            i: for (; c < e.length; ) {
              let n,
                r = c + o,
                i = e.subarray(c, r),
                l = a.decode(i, { stream: !0 }),
                p = h + l,
                f = -1;
              for (; null !== (n = t.exec(p)); ) {
                d = u + (f = n.index - h.length);
                break i;
              }
              ((c = r), (u += l.length));
              let g = f > -1 ? f + s : l.length - s;
              h = l.slice(g);
            }
            return (d >= 0 && (d += r >= 0 ? r : l + r), d);
          }
          let r = n(t, "IDAT", 12);
          return r >= 12 && n(t, "acTL", 8, r) >= 8;
        })(await e.arrayBuffer())
      );
    }
    static isAnimatedImageType(e) {
      return J.includes(e || "");
    }
    static isStaticImageType(e) {
      return G.includes(e || "");
    }
    static isVectorImageType(e) {
      return q.includes(e || "");
    }
    static isImageType(e) {
      return Z.includes(e || "");
    }
    static async usingObjectURL(e, t) {
      let n = URL.createObjectURL(e);
      try {
        return await t(n);
      } finally {
        URL.revokeObjectURL(n);
      }
    }
  }
  function et(e, t, n) {
    return e + (t - e) * n;
  }
  function en(e, t, n) {
    return (n - e) / (t - e);
  }
  function er(e = "") {
    let t = 0,
      n = 0,
      r = 0,
      i = 0;
    function o() {
      let e = t ^ (t << 11);
      return (
        (t = n),
        (n = r),
        (r = i),
        ((i ^= ((i >>> 19) ^ e ^ (e >>> 8)) >>> 0) / 0x100000000) * 2
      );
    }
    for (let n = 0; n < e.length + 64; n++) ((t ^= e.charCodeAt(n)), o());
    return o;
  }
  function ei(e, t, n, r = !1) {
    let [i, o] = t,
      [s, a] = n,
      l = s + ((e - i) / (o - i)) * (a - s);
    return r ? (s < a ? Math.max(Math.min(l, a), s) : Math.max(Math.min(l, s), a)) : l;
  }
  function eo(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t);
  }
  function es(e, t) {
    if (eo(e, t)) return e[t];
  }
  function ea(e) {
    return Object.keys(e);
  }
  function el(e) {
    return Object.values(e);
  }
  function ed(e) {
    return Object.entries(e);
  }
  function ec(e) {
    return Object.fromEntries(e);
  }
  function eu(e, t) {
    let n = {},
      r = !1;
    for (let i in e) {
      if (!Object.prototype.hasOwnProperty.call(e, i)) continue;
      let o = e[i];
      t(i, o) ? (n[i] = o) : (r = !0);
    }
    return r ? n : e;
  }
  function eh(e, t) {
    let n = {};
    for (let r in e) Object.prototype.hasOwnProperty.call(e, r) && (n[r] = t(r, e[r]));
    return n;
  }
  function ep(e, t) {
    if (e === t) return !0;
    let n = Object.keys(e);
    if (n.length !== Object.keys(t).length) return !1;
    for (let r of n) if (!eo(t, r) || !Object.is(e[r], t[r])) return !1;
    return !0;
  }
  function ef(e, t) {
    let n = [];
    for (let r in e) Object.is(e[r], t[r]) || n.push(r);
    return n;
  }
  function eg(e, t, n = 1e-6) {
    return f(e, t, (e, t) => {
      if ("number" == typeof e && "number" == typeof t) return Math.abs(e - t) < n;
    });
  }
  let em = "#40C057",
    ey = "#FFC078";
  class eb {
    startTime = 0;
    name = "";
    frames = 0;
    started = !1;
    frame = null;
    recordFrame = () => {
      (this.frames++, this.started && (this.frame = requestAnimationFrame(this.recordFrame)));
    };
    start(e) {
      ((this.name = e),
        (this.frames = 0),
        (this.started = !0),
        null !== this.frame && cancelAnimationFrame(this.frame),
        (this.frame = requestAnimationFrame(this.recordFrame)),
        (this.startTime = performance.now()));
    }
    stop() {
      ((this.started = !1), null !== this.frame && cancelAnimationFrame(this.frame));
      let e = (performance.now() - this.startTime) / 1e3,
        t = 0 === e ? 0 : Math.floor(this.frames / e),
        n = t > 55 ? em : t > 30 ? ey : "#E03131",
        r = this.name[0].toUpperCase() + this.name.slice(1);
      console.debug(
        `%cPerf%c ${r} %c${t}%c fps`,
        `color: white; background: ${em};padding: 2px;border-radius: 3px;`,
        "font-weight: normal",
        `font-weight: bold; padding: 2px; background: ${n};color: ${n === ey ? "black" : "white"};`,
        "font-weight: normal",
      );
    }
    isStarted() {
      return this.started;
    }
  }
  let ex = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    ev = ex[0],
    ew = ex[ex.length - 1],
    eS = "A" + ev.repeat(26);
  function ek(e) {
    let t = (function (e) {
      if (e >= "a" && e <= "z") return e.charCodeAt(0) - 97 + 2;
      if (e >= "A" && e <= "Z") return 90 - e.charCodeAt(0) + 2;
      throw Error("invalid order key head: " + e);
    })(e[0]);
    if (t > e.length) throw Error("invalid order key: " + e);
    return e.slice(0, t);
  }
  function eC(e) {
    let t = e.charCodeAt(0);
    return t <= 57 ? t - 48 : t <= 90 ? t - 55 : t - 61;
  }
  function eT(e) {
    if (e === eS) throw Error("invalid order key: " + e);
    let t = ek(e);
    if (e.length > t.length && e[e.length - 1] === ev) throw Error("invalid order key: " + e);
  }
  function eP(e, t) {
    if (null != t && e >= t) throw Error(e + " >= " + t);
    if (e.slice(-1) === ev || (t && t.slice(-1) === ev)) throw Error("trailing zero");
    if (t) {
      let n = 0;
      for (; (e[n] || ev) === t[n]; ) n++;
      if (n > 0) return t.slice(0, n) + eP(e.slice(n), t.slice(n));
    }
    let n = e ? eC(e[0]) : 0,
      r = null != t ? eC(t[0]) : ex.length;
    return r - n > 1
      ? ex[Math.round(0.5 * (n + r))]
      : t && t.length > 1
        ? t.slice(0, 1)
        : ex[n] + eP(e.slice(1), null);
  }
  function eE(e) {
    let [t, ...n] = e.split(""),
      r = !0;
    for (let e = n.length - 1; r && e >= 0; e--) {
      let t = eC(n[e]) + 1;
      t === ex.length ? (n[e] = ev) : ((n[e] = ex[t]), (r = !1));
    }
    if (r) {
      if ("Z" === t) return "a" + ev;
      if ("z" === t) return null;
      let e = String.fromCharCode(t.charCodeAt(0) + 1);
      return (e > "a" ? n.push(ev) : n.pop(), e + n.join(""));
    }
    return t + n.join("");
  }
  function e_(e, t) {
    if (null != e && null != t && e >= t) throw Error(e + " >= " + t);
    if (null == e) {
      if (null == t) return "a" + ev;
      let e = ek(t),
        n = t.slice(e.length);
      if (e === eS) return e + eP("", n);
      if (e < t) return e;
      let r = (function (e) {
        let [t, ...n] = e.split(""),
          r = !0;
        for (let e = n.length - 1; r && e >= 0; e--) {
          let t = eC(n[e]) - 1;
          -1 === t ? (n[e] = ew) : ((n[e] = ex[t]), (r = !1));
        }
        if (r) {
          if ("a" === t) return "Z" + ew;
          if ("A" === t) return null;
          let e = String.fromCharCode(t.charCodeAt(0) - 1);
          return (e < "Z" ? n.push(ew) : n.pop(), e + n.join(""));
        }
        return t + n.join("");
      })(e);
      if (null == r) throw Error("cannot decrement any more");
      return r;
    }
    if (null == t) {
      let t = ek(e),
        n = e.slice(t.length),
        r = eE(t);
      return null == r ? t + eP(n, null) : r;
    }
    let n = ek(e),
      r = e.slice(n.length),
      i = ek(t),
      o = t.slice(i.length);
    if (n === i) return n + eP(r, o);
    let s = eE(n);
    if (null == s) throw Error("cannot increment any more");
    return s < t ? s : n + eP(r, null);
  }
  let eI = function (e, t, n) {
      if (0 === n) return [];
      (null != e && eT(e), null != t && eT(t));
      let r = (function e(t, n, r) {
          if (0 === r) return [];
          if (1 === r) return [e_(t, n)];
          if (null == n) {
            let e = e_(t, n),
              i = [e];
            for (let t = 0; t < r - 1; t++) i.push((e = e_(e, n)));
            return i;
          }
          if (null == t) {
            let e = e_(t, n),
              i = [e];
            for (let n = 0; n < r - 1; n++) i.push((e = e_(t, e)));
            return (i.reverse(), i);
          }
          let i = Math.floor(r / 2),
            o = e_(t, n);
          return [...e(t, o, i), o, ...e(o, n, r - i - 1)];
        })(e, t, n + 1),
        i = Array(n);
      for (let e = 0; e < n; e++)
        i[e] = (function (e, t) {
          let n = e_(e, t);
          for (let r = 0; r < 16; r++) (0.5 > Math.random() ? (e = n) : (t = n), (n = e_(e, t)));
          return n;
        })(r[e], r[e + 1]);
      return i;
    },
    eM = "a0";
  function eA(e) {
    try {
      eT(e);
    } catch {
      throw Error("invalid index: " + e);
    }
  }
  function ej(e, t, n) {
    return eI(e ?? null, t ?? null, n);
  }
  function eO(e, t) {
    return eI(e ?? null, null, t);
  }
  function ez(e, t) {
    return eI(e ?? null, t ?? null, 1)[0];
  }
  function eL(e = null) {
    return eI(e, null, 1)[0];
  }
  function eD(e = null) {
    return eI(null, e, 1)[0];
  }
  function e$(e, t = "a1") {
    return [t, ...eI(t, null, e)];
  }
  function eF(e, t) {
    return e.index < t.index ? -1 : +(e.index > t.index);
  }
  function eR(e, t) {
    return e.id > t.id ? 1 : -1;
  }
  function eN(e) {
    try {
      return localStorage.getItem(e);
    } catch {
      return null;
    }
  }
  function eB(e, t) {
    try {
      localStorage.setItem(e, t);
    } catch {}
  }
  function eH() {
    try {
      localStorage.clear();
    } catch {}
  }
  function eU(e) {
    try {
      return sessionStorage.getItem(e);
    } catch {
      return null;
    }
  }
  function eW(e, t) {
    try {
      sessionStorage.setItem(e, t);
    } catch {}
  }
  function eY(e) {
    try {
      sessionStorage.removeItem(e);
    } catch {}
  }
  function eK() {
    try {
      sessionStorage.clear();
    } catch {}
  }
  let eV = !1;
  function* eX(e) {
    let t =
      (!eV &&
        ((eV = !0),
        "u" > typeof Intl &&
          "Segmenter" in Intl &&
          (o = new Intl.Segmenter(void 0, { granularity: "grapheme" }))),
      o);
    if (t) for (let { segment: n } of t.segment(e)) yield n;
    else yield* e;
  }
  function eq(e) {
    if (!e) return "";
    for (let t of eX(e)) return t;
    return "";
  }
  var eG = n(41463);
  let eJ = () => void 0 !== eG && !1,
    eZ = (e) => 0.9 * Math.floor(1e3 / e);
  class eQ {
    targetFps;
    targetTimePerFrame;
    fpsQueue = [];
    frameRaf;
    flushRaf;
    lastFlushTime;
    constructor(e = 120) {
      ((this.targetFps = e),
        (this.targetTimePerFrame = eZ(e)),
        (this.lastFlushTime = -this.targetTimePerFrame));
    }
    updateTargetFps(e) {
      e !== this.targetFps &&
        ((this.targetFps = e),
        (this.targetTimePerFrame = eZ(e)),
        (this.lastFlushTime = -this.targetTimePerFrame));
    }
    flush() {
      for (let e of this.fpsQueue.splice(0, this.fpsQueue.length)) e();
    }
    tick(e = !1) {
      if (this.frameRaf) return;
      let t = Date.now();
      if (t - this.lastFlushTime < this.targetTimePerFrame) {
        this.frameRaf = requestAnimationFrame(() => {
          ((this.frameRaf = void 0), this.tick(!0));
        });
        return;
      }
      if (e) {
        if (this.flushRaf) return;
        ((this.lastFlushTime = t), this.flush());
      } else {
        if (this.flushRaf) return;
        this.flushRaf = requestAnimationFrame(() => {
          ((this.flushRaf = void 0), (this.lastFlushTime = Date.now()), this.flush());
        });
      }
    }
    fpsThrottle(e) {
      if (eJ())
        return (
          (e.cancel = () => {
            (this.frameRaf && (cancelAnimationFrame(this.frameRaf), (this.frameRaf = void 0)),
              this.flushRaf && (cancelAnimationFrame(this.flushRaf), (this.flushRaf = void 0)));
          }),
          e
        );
      let t = () => {
        this.fpsQueue.includes(e) || (this.fpsQueue.push(e), this.tick());
      };
      return (
        (t.cancel = () => {
          let t = this.fpsQueue.indexOf(e);
          t > -1 && this.fpsQueue.splice(t, 1);
        }),
        t
      );
    }
    throttleToNextFrame(e) {
      return eJ()
        ? (e(), () => void 0)
        : (this.fpsQueue.includes(e) || (this.fpsQueue.push(e), this.tick()),
          () => {
            let t = this.fpsQueue.indexOf(e);
            t > -1 && this.fpsQueue.splice(t, 1);
          });
    }
  }
  let e0 = new eQ(120);
  function e1(e) {
    return e0.throttleToNextFrame(e);
  }
  class e2 {
    timeouts = new Map();
    intervals = new Map();
    rafs = new Map();
    constructor() {
      ((this.setTimeout = this.setTimeout.bind(this)),
        (this.setInterval = this.setInterval.bind(this)),
        (this.requestAnimationFrame = this.requestAnimationFrame.bind(this)),
        (this.clearTimeout = this.clearTimeout.bind(this)),
        (this.clearInterval = this.clearInterval.bind(this)),
        (this.cancelAnimationFrame = this.cancelAnimationFrame.bind(this)),
        (this.dispose = this.dispose.bind(this)));
    }
    setTimeout(e, t, n, ...r) {
      let i = e5(this.timeouts, e),
        o = !1,
        s = -1,
        a =
          "function" == typeof t
            ? (...e) => {
                ((o = !0), i.delete(s), t(...e));
              }
            : t;
      return ((s = window.setTimeout(a, n, r)), o || i.add(s), s);
    }
    setInterval(e, t, n, ...r) {
      let i = window.setInterval(t, n, r);
      return (e5(this.intervals, e).add(i), i);
    }
    requestAnimationFrame(e, t) {
      let n = e5(this.rafs, e),
        r = !1,
        i = -1;
      return (
        (i = window.requestAnimationFrame((e) => {
          ((r = !0), n.delete(i), t(e));
        })),
        r || n.add(i),
        i
      );
    }
    clearTimeout(e, t) {
      void 0 !== t && (clearTimeout(t), this.timeouts.get(e)?.delete(t));
    }
    clearInterval(e, t) {
      void 0 !== t && (clearInterval(t), this.intervals.get(e)?.delete(t));
    }
    cancelAnimationFrame(e, t) {
      void 0 !== t && (cancelAnimationFrame(t), this.rafs.get(e)?.delete(t));
    }
    dispose(e) {
      (this.timeouts.get(e)?.forEach((e) => clearTimeout(e)),
        this.intervals.get(e)?.forEach((e) => clearInterval(e)),
        this.rafs.get(e)?.forEach((e) => cancelAnimationFrame(e)),
        this.timeouts.delete(e),
        this.intervals.delete(e),
        this.rafs.delete(e));
    }
    disposeAll() {
      for (let e of new Set([
        ...this.timeouts.keys(),
        ...this.intervals.keys(),
        ...this.rafs.keys(),
      ]))
        this.dispose(e);
    }
    forContext(e) {
      return {
        setTimeout: (t, n, ...r) => this.setTimeout(e, t, n, r),
        setInterval: (t, n, ...r) => this.setInterval(e, t, n, r),
        requestAnimationFrame: (t) => this.requestAnimationFrame(e, t),
        clearTimeout: (t) => this.clearTimeout(e, t),
        clearInterval: (t) => this.clearInterval(e, t),
        cancelAnimationFrame: (t) => this.cancelAnimationFrame(e, t),
        dispose: () => this.dispose(e),
      };
    }
  }
  function e5(e, t) {
    let n = e.get(t);
    return (n || ((n = new Set()), e.set(t, n)), n);
  }
  function e3(e, t) {
    try {
      return new URL(e, t);
    } catch {
      return;
    }
  }
  function e6(e) {
    return void 0 !== e;
  }
  let e4 =
      "u" > typeof globalThis && globalThis.structuredClone
        ? [globalThis.structuredClone, !0]
        : "u" > typeof global && global.structuredClone
          ? [global.structuredClone, !0]
          : "u" > typeof window && window.structuredClone
            ? [window.structuredClone, !0]
            : [(e) => (e ? JSON.parse(JSON.stringify(e)) : e), !1],
    e8 = e4[0];
  e4[1];
  let e7 = Object.getPrototypeOf(e8({})),
    e9 = new Set();
  function te(e) {
    e9.has(e) || (e9.add(e), console.warn(`[tldraw] ${e}`));
  }
  a("@tldraw/utils", "5.5.2", "esm");
};
export default factory;
