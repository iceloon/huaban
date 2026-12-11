// Webpack 52747
const factory = (e, t, a) => {
  function i(e, t) {
    return "image-to-video" === e.mode ? t : void 0;
  }
  a.d(t, { C: () => r, T: () => i });
  let n =
    /首尾帧|首帧[\s\S]{0,24}尾帧|尾帧[\s\S]{0,24}首帧|first\s*frame[\s\S]{0,32}last\s*frame|start\s*frame[\s\S]{0,32}end\s*frame/i;
  function r(e, t) {
    let a,
      i,
      r =
        ((i = (a = t.map((t, a) => ({
          reference: t,
          index: a,
          mentionIndex: (function (e, t, a) {
            let i = [`@图片${a + 1}`, `@图像${a + 1}`, `@image${a + 1}`],
              n = t.name.trim(),
              r = i.reduce((t, a) => {
                let i = e.indexOf(a);
                return i >= 0 && (t < 0 || i < t) ? i : t;
              }, -1);
            if (r >= 0 || !n) return r;
            let s = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
              o = RegExp(`@${s}(?!\\d)`).exec(e);
            return o?.index ?? -1;
          })(e, t, a),
        }))).some((e) => e.mentionIndex >= 0)),
        a
          .sort((e, t) => {
            if (i) {
              let a = e.mentionIndex >= 0 ? e.mentionIndex : Number.MAX_SAFE_INTEGER,
                i = t.mentionIndex >= 0 ? t.mentionIndex : Number.MAX_SAFE_INTEGER;
              if (a !== i) return a - i;
            }
            return e.index - t.index;
          })
          .map(({ reference: e }) => e)),
      s = r.filter((e) => void 0 === e.mediaType || "image" === e.mediaType),
      o = n.test(e);
    if (o && s.length >= 2) {
      let e = s[0],
        t = s[1];
      return {
        mode: "first-last-frame",
        orderedReferences: r,
        firstFrame: e,
        lastFrame: t,
        supportingReferences: [],
        roles: r.map((a) => ({
          reference: a,
          role: a.id === e.id ? "first-frame" : a.id === t.id ? "last-frame" : "reference",
        })),
      };
    }
    if (o && 1 === s.length) {
      let e = s[0],
        t = e.id;
      return {
        mode: "image-to-video",
        orderedReferences: r,
        firstFrame: e,
        supportingReferences: [],
        roles: r.map((e) => ({ reference: e, role: e.id === t ? "first-frame" : "reference" })),
      };
    }
    if (r.some((e) => "video" === e.mediaType) || s.length > 1)
      return {
        mode: s.length > 1 ? "multi-image-to-video" : "reference-to-video",
        orderedReferences: r,
        supportingReferences: r,
        roles: r.map((e) => ({ reference: e, role: "reference" })),
      };
    let l = s[0],
      c = l?.id,
      d = c ? r.filter((e) => e.id !== c) : r.slice();
    return {
      mode: l ? "image-to-video" : "text-to-video",
      orderedReferences: r,
      primaryImage: l,
      supportingReferences: d,
      roles: r.map((e) => ({ reference: e, role: e.id === c ? "first-frame" : "reference" })),
    };
  }
};
export default factory;
