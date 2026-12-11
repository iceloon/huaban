import { child, el, metaOutlet } from "./writer.mjs";

// Flight emits the labels and imports as separate sequential records. Keep a
// local base for each boundary group rather than repeating all the hex ids.
export const sequence = (base) => (n) => (parseInt(base, 16) + n).toString(16);
export function boundaries(f, base) {
  const id = sequence(base),
    pre = f.prefetch;
  const outlet = id(0),
    suspense = id(1),
    result = id(2),
    v = pre ? 4 : 3,
    m = 6;
  f.client(outlet, 90484, "OutletBoundary");
  f.row(suspense, "$Sreact.suspense");
  f.row(id(v), "ViewportBoundary");
  f.client(id(v + 1), 90484, "$" + id(v));
  f.row(id(m), "MetadataBoundary");
  f.client(id(m + 1), 90484, "$" + id(m));
  if (pre) f.client(id(8), 86869, "IconMark");
  else if (f.mode === "document") f.client(id(9), 27123, "default", null, true);
  return {
    node: metaOutlet("$L" + outlet, "$" + suspense, "$@" + result),
    result,
    pageReady: id(3),
    head: {
      viewport: "$L" + id(v + 1),
      viewportValue: pre ? f.viewport() : "$L" + id(v + 2),
      metadata: "$L" + id(m + 1),
      suspense: "$" + suspense,
      metadataValue: pre ? f.metadata("$L" + id(8)) : "$L" + id(m + 2),
    },
    globalError: "$" + id(9),
    viewportValue: id(v + 2),
    metadataValue: id(m + 2),
    icon: id(8),
    ready: id(9),
    action: id(10),
    update: id(11),
  };
}
export function finish(f, b, icon) {
  f.row(b.viewportValue, f.viewport());
  f.client(icon, 86869, "IconMark");
  f.row(b.result, null);
  f.row(b.metadataValue, f.metadata("$L" + icon));
}
export function pageClient(f, { chunks, gate }) {
  const id = sequence(gate);
  f.chunks(chunks);
  f.row(id(0), "WorkspacePageGate");
  f.client(id(1), 13172, "$" + id(0), f.route.group);
  let component = id(2);
  if (f.route.export === "StyleLibraryPage") {
    f.row(component, f.route.export);
    f.page(id(3), "$" + component);
    component = id(3);
  } else f.page(component);
  return child("$L" + id(1), el("$L" + component));
}
