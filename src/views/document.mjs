import {
  chunkFiles,
  dependencies,
  deployment,
  fonts,
  runtime,
} from "./client-assets.mjs";
import { site } from "./site.mjs";
import { baseStyleKeys } from "./routes.mjs";
import { stylesheets } from "../styles/entries.mjs";

const escapeHtml = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
// Each line is a markup fragment (not a text node): avoid adding whitespace
// children between the hydration markers. Token values are not expanded again.
function render(template, values) {
  return template
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .join("")
    .replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!Object.hasOwn(values, key))
        throw new Error(`Unknown HTML template token: ${key}`);
      return values[key];
    });
}
export const deploySuffix = (enabled) => (enabled ? `?dpl=${deployment}` : "");
export const cssPath = (key) => "/_next/static/css/" + stylesheets[key].file;
export const fontPath = (file) => "/_next/static/media/" + file;

export function renderDocument(templates, route, tagged, flight) {
  const suffix = deploySuffix(tagged),
    js = (file) => "/_next/static/chunks/" + file + suffix;
  const flags = [
    ...new Set([...dependencies.layout, ...dependencies[route.group]]),
  ];
  const scripts = [
    runtime["4bd1b696"],
    runtime["3794"],
    runtime.main,
    ...flags.map((id) => chunkFiles[id]),
  ];
  const keys = [...baseStyleKeys, ...(route.styles ?? [])];
  return render(templates.document, {
    ...Object.fromEntries(
      Object.entries(site)
        .filter(([, v]) => typeof v === "string")
        .map(([k, v]) => [k, escapeHtml(v)]),
    ),
    deployment,
    fontPreloads: !route.preloadFonts
      ? ""
      : fonts
          .map(
            (f) =>
              `<link rel="preload" href="${fontPath(f)}${suffix}" as="font" crossorigin="" type="font/woff2"/>`,
          )
          .join(""),
    styleLinks: keys
      .map(
        (k) =>
          `<link rel="stylesheet" href="${cssPath(k)}${suffix}" data-precedence="next"/>`,
      )
      .join(""),
    headScripts: scripts
      .map((f) => `<script src="${js(f)}" async=""></script>`)
      .join(""),
    icons: site.icons
      .map(
        (icon) =>
          "<link " +
          Object.entries(icon)
            .map(([k, v]) => `${k}="${escapeHtml(v)}"`)
            .join(" ") +
          "/>",
      )
      .join(""),
    webpack: js(runtime.webpack),
    polyfills: js(runtime.polyfills),
    workspaceMarker: route.marker
      ? '<template data-workspace-entry="workspace-v23"></template>'
      : "",
    firstRun: render(templates.firstRun, {
      glow: escapeHtml(route.glow ?? "_R_av5uivb_"),
    }),
    bootstrapData: JSON.stringify([1, flight])
      .replaceAll("<", "\\u003c")
      .replaceAll("\u2028", "\\u2028")
      .replaceAll("\u2029", "\\u2029"),
  });
}
