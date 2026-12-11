import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { stylesheets } from "../src/styles/entries.mjs";
import { routes } from "../src/views/routes.mjs";
import { renderDocument } from "../src/views/document.mjs";
import { renderFlight } from "../src/views/flight/index.mjs";

const templates = new URL("../src/views/templates/", import.meta.url);
const styles = new URL("../src/styles/", import.meta.url);
const from = (base, name) => readFile(new URL(name, base), "utf8");

async function renderStyles(sources) {
  const parts = await Promise.all(
    sources.map(async (source) => {
      if (typeof source === "string") return from(styles, source);
      return `@layer ${source.layer} {\n${await renderStyles(source.sources)}}\n`;
    }),
  );
  return parts.join("\n");
}

// Rebuild the legacy static route protocol from source. OutputRoot is the
// caller's staging directory (not inferred from cwd). This function neither
// reads a previous build nor removes files belonging to other build tasks.
export async function buildViews(outputRoot) {
  const root = path.resolve(outputRoot);
  async function emit(file, text) {
    const dest = path.join(root, file);
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, text, "utf8");
  }
  const [document, firstRun] = await Promise.all(
    ["document.html", "first-run.html"].map((name) => from(templates, name)),
  );
  const index = {};
  for (const [name, route] of Object.entries(routes)) {
    for (const [tagged, files] of [
      [false, route.html],
      [true, route.deploymentHtml],
    ]) {
      if (!files) continue;
      const html = renderDocument(
        { document, firstRun },
        route,
        tagged,
        renderFlight(name, route, { tagged }),
      );
      await Promise.all(files.map((file) => emit(file, html)));
    }
    if (route.rsc) {
      const rsc = renderFlight(name, route, {
        tagged: true,
        mode: route.prefetch ? "prefetch" : "navigation",
      });
      await emit("_rsc/" + route.rsc, rsc);
      if (route.navigation)
        index[route.navigation] = {
          file: route.rsc,
          size: Buffer.byteLength(rsc),
          prefetch: !!route.prefetch,
          ...(route.cache === undefined ? {} : { cache: route.cache }),
        };
    }
  }
  await emit("_rsc/index.json", JSON.stringify(index, null, 2) + "\n");
  await Promise.all(
    Object.values(stylesheets).map(async ({ file, sources }) =>
      emit("_next/static/css/" + file, await renderStyles(sources)),
    ),
  );
}
