// Webpack 77324
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    createLinkPrefetchPartialError: function () {
      return u;
    },
    createUnrenderedSegmentError: function () {
      return a;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  function a(e, t) {
    let r = `Route "${e}": Could not validate that a segment in your UI has instant navigation.`;
    if (t.length > 0) {
      let e = 1 === t.length ? "Dropped segment" : "Dropped segments";
      r += `

This segment was dropped from rendering. Issues that would prevent instant navigation will go undetected.

${e}:
${t.map((e) => `  ${e}`).join("\n")}

Ways to fix this:
  - [render] Render the dropped segment
  - [ignore] Set \`export const instant = false\` to opt the dropped segment out of instant-navigation validation

Learn more: https://nextjs.org/docs/messages/instant-unrendered-segment`;
    }
    return Error(r);
  }
  function u(e) {
    return Error(`Next.js encountered dynamic data during prefetching for "${e}".

This will lead to slower, more expensive prefetches.

Ways to fix this:
  - [upgrade] Opt into Partial Prefetching by exporting \`const prefetch = 'partial'\` from the page or layout, or by setting \`partialPrefetching: true\` in next.config to opt the whole app in
  - [disable] Remove \`prefetch={true}\` from the <Link> to use the default prefetch
  - [ignore] Set \`export const instant = false\` to opt the route out of instant-navigation validation

Learn more: https://nextjs.org/docs/messages/instant-link-prefetch-partial`);
  }
};
export default factory;
