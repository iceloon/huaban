import { chunkFiles, dependencies, fonts } from "../client-assets.mjs";
import { cssPath, fontPath, deploySuffix } from "../document.mjs";
import { baseStyleKeys } from "../routes.mjs";
import { site, navigationText } from "../site.mjs";
import { notFound } from "./not-found.mjs";

export const el = (type, props = {}, key = null) => ["$", type, key, props];
export const child = (type, children, key = null) =>
  el(type, { children }, key);
export const U = "$undefined";
const hex = (id, n) => (parseInt(id, 16) + n).toString(16);
export const segment = (s, r, { h, p = false, v = null, stream, c } = {}) => [
  ["children", { s, h, d: { r, p, v, s: stream }, c }],
];
export const metaOutlet = (outlet, suspense, result) =>
  child(
    outlet,
    el(suspense, { name: "Next.MetadataOutlet", children: result }),
  );
export const projectParam = {
  n: "projectId",
  t: "d",
  k: "__PROJECT_ID__",
  s: [],
};
export const projectRoot = (client, component) =>
  el(client, {
    Component: component,
    serverProvidedParams: {
      searchParams: {},
      params: { projectId: projectParam.k },
      promises: null,
    },
  });

// Ordered Flight records, not a key/value map. Hex ids are request-local;
// X/C control records may legally reuse one id in the same payload.
export class Flight {
  constructor(route, { tagged = false, mode = "document" } = {}) {
    this.route = route;
    this.suffix = deploySuffix(tagged);
    this.mode = mode;
    this.lines = [];
    this.chunkRefs = new Map();
    this.prefetch = mode === "prefetch";
  }
  row(id, value) {
    this.lines.push(id + ":" + JSON.stringify(value) + "\n");
  }
  control(id, opcode) {
    this.lines.push(id + ":" + opcode + "\n");
  }
  hint(value) {
    this.control("", "HL" + JSON.stringify(value));
  }
  toString() {
    return this.lines.join("");
  }
  // Reuse previously declared layout chunks; import tables still reference
  // every dependency in the exact order that the client module expects.
  chunks(start, group = this.route.group) {
    let n = 0;
    for (const id of dependencies[group])
      if (!this.chunkRefs.has(id)) {
        const ref = hex(start, n++);
        this.chunkRefs.set(id, "$" + ref);
        this.row(ref, "static/chunks/" + chunkFiles[id] + this.suffix);
      }
  }
  client(id, module, name, group, asyncModule = false) {
    const deps = (dependencies[group] ?? []).flatMap((dep) => {
      if (!this.chunkRefs.has(dep))
        throw new Error("Missing Flight chunk reference: " + dep);
      return [String(dep), this.chunkRefs.get(dep)];
    });
    this.control(
      id,
      "I" + JSON.stringify([module, deps, name, ...(asyncModule ? [1] : [])]),
    );
  }
  page(id, name = this.route.export) {
    this.client(
      id,
      this.route.module,
      name,
      this.route.group,
      this.route.asyncModule,
    );
  }
  layoutClients(start) {
    this.row("1", "$Sreact.fragment");
    this.client("2", 57121, "");
    this.client("3", 74581, "");
    this.chunks(start, "layout");
    this.client(hex(start, 7), 85979, "VisitorTracker", "layout");
    this.client(hex(start, 8), 70872, "TooltipProvider", "layout");
    this.row(hex(start, 9), "WorkspaceProvider");
    this.client(hex(start, 10), 73885, "$" + hex(start, 9), "layout");
  }
  hints(keys, { fontHints = false } = {}) {
    if (fontHints)
      for (const name of fonts)
        this.hint([
          fontPath(name) + this.suffix,
          "font",
          { crossOrigin: "", type: "font/woff2" },
        ]);
    for (const k of keys) this.hint([cssPath(k) + this.suffix, "style"]);
  }
  css(keys) {
    return keys?.length
      ? keys.map((k, i) =>
          el(
            "link",
            {
              rel: "stylesheet",
              href: cssPath(k) + this.suffix,
              precedence: "next",
              ...(this.prefetch ? {} : { crossOrigin: U, nonce: U }),
            },
            String(i),
          ),
        )
      : null;
  }
  router(type = "$L2", template = "$L3", notFoundTree) {
    return el(type, {
      parallelRouterKey: "children",
      ...(this.prefetch ? {} : { error: U, errorStyles: U, errorScripts: U }),
      template: el(template),
      ...(this.prefetch
        ? { notFound: notFoundTree }
        : {
            templateStyles: U,
            templateScripts: U,
            notFound: notFoundTree ?? U,
            forbidden: U,
            unauthorized: U,
          }),
    });
  }
  viewport() {
    return [
      { charSet: "utf-8" },
      { name: "viewport", content: site.viewport },
      { name: "theme-color", content: site.themeColor },
      { name: "color-scheme", content: site.scheme },
    ].map((props, i) => el("meta", props, String(i)));
  }
  metadata(icon) {
    const text = this.mode === "document" ? site : navigationText;
    return [
      child("title", text.title, "0"),
      el("meta", { name: "description", content: text.description }, "1"),
      ...site.icons.map((props, i) => el("link", props, String(2 + i))),
      el(icon, {}, "6"),
    ];
  }
  layout() {
    const [tracker, tip, workspace] = this.prefetch
      ? ["$Lf", "$L10", "$L12"]
      : ["$Ld", "$Le", "$L10"];
    const body = el("body", {
      className: site.bodyClass,
      children: [
        el(tracker),
        child(
          tip,
          child(workspace, this.router("$L2", "$L3", notFound(el, true))),
        ),
      ],
    });
    const doc = el("html", {
      lang: site.lang,
      className: site.htmlClass,
      style: { colorScheme: site.scheme },
      children: body,
    });
    return segment(
      "(canvas)",
      child("$1", [this.css(baseStyleKeys), doc], "c"),
      this.prefetch
        ? { h: 112, p: "$@13", stream: "$6", c: "$Q14" }
        : { h: this.route.prefetch ? 528 : 16, c: "$Q11" },
    );
  }
  head({
    fragment = "$1",
    viewport,
    viewportKey = null,
    viewportValue,
    metadata,
    metadataKey = null,
    suspense,
    metadataValue,
  }) {
    return child(
      fragment,
      [
        null,
        child(viewport, viewportValue, viewportKey),
        child(
          metadata,
          [
            el("div", {
              hidden: true,
              children: el(suspense, {
                name: "Next.Metadata",
                children: metadataValue,
              }),
            }),
            null,
          ],
          metadataKey,
        ),
        ...(this.mode === "navigation"
          ? []
          : [el("meta", { name: "next-size-adjust", content: "" })]),
      ],
      "h",
    );
  }
  documentRoot(head, globalError) {
    const shell = child(
      "$1",
      [null, this.router("$L2", "$L3", notFound(el, false))],
      "c",
    );
    return {
      P: null,
      c: this.route.segments,
      q: this.route.query ?? "",
      i: false,
      t: {
        t: {
          s: "",
          h: this.route.prefetch ? 528 : 16,
          d: { r: shell, p: false, v: "$4" },
          c: "$Q5",
        },
        h: { r: this.head(head), p: false, v: null },
      },
      m: U,
      G: [globalError, []],
      S: !!this.route.prefetch,
      r: U,
      s: U,
      a: U,
      l: U,
      p: U,
      d: U,
    };
  }
  navigationRoot(head) {
    return {
      q: this.route.query ?? "",
      i: false,
      S: false,
      r: U,
      t: {
        t: { s: "", h: 16, d: { r: null, p: true, v: null }, c: "$Q1" },
        h: { r: this.head(head), p: false, v: null },
      },
    };
  }
  prefetchRoot(head, { ready, action, update }) {
    const shell = child(
      "$1",
      [null, this.router("$L2", "$L3", notFound(el, false))],
      "c",
    );
    return {
      t: {
        t: {
          s: "",
          h: 80,
          d: { r: shell, p: "$@4", v: "$5", s: "$6" },
          c: "$Q7",
        },
        h: { r: this.head(head), p: ready, v: null, s: "$6" },
      },
      a: action,
      u: update,
    };
  }
}
