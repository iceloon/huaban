import { baseStyleKeys } from "../../routes.mjs";
import { child, el, segment } from "../writer.mjs";
import { boundaries, finish, pageClient } from "../boundaries.mjs";

export function homeOrProjects(f) {
  const home = f.route.group === "home";
  f.layoutClients("6");
  const b = boundaries(f, home ? "13" : "15");
  f.hints(baseStyleKeys, { fontHints: true });
  f.control("4", "X");
  f.row(
    home ? "11" : "13",
    segment(
      "__PAGE__",
      child("$1", [home ? "$L12" : "$L14", null, b.node], "c"),
    ),
  );
  if (!home)
    f.row(
      "11",
      segment("projects", child("$1", [null, "$L12"], "c"), { c: "$Q13" }),
    );
  f.row("5", f.layout());
  f.row("0", f.documentRoot(b.head, b.globalError));
  if (home) {
    f.chunks("1d");
    f.row("21", f.route.export);
    f.page("22", "$21");
    f.control("4", "C");
    f.row("12", [
      el("template", { "data-workspace-entry": "workspace-v23" }),
      el("$L22"),
    ]);
  } else {
    const page = pageClient(f, { chunks: "1f", gate: "2a" });
    f.control("4", "C");
    f.row("12", f.router());
    f.row("14", page);
  }
  finish(f, b, home ? "23" : "2d");
}

export function projectsNavigation(f, keyBase) {
  const settings = !!f.route.query,
    frag = settings ? "$4" : "$3";
  f.row(frag.slice(1), "$Sreact.fragment");
  const b = boundaries(f, settings ? "6" : "7");
  f.row(
    settings ? "3" : "5",
    segment(
      "__PAGE__",
      child(frag, [settings ? "$L5" : "$L6", null, b.node], "c"),
    ),
  );
  f.row(
    "2",
    settings
      ? segment("projects", null, { h: 0, p: true, c: "$Q3" })
      : segment("projects", child(frag, [null, "$L4"], "c"), { c: "$Q5" }),
  );
  f.row("1", segment("(canvas)", null, { h: 16, p: true, c: "$Q2" }));
  f.row(
    "0",
    f.navigationRoot({
      ...b.head,
      fragment: frag,
      viewportKey: keyBase + "v",
      metadataKey: keyBase + "m",
    }),
  );
  if (!settings) {
    f.client("10", 57121, "");
    f.client("11", 74581, "");
  }
  const page = pageClient(
    f,
    settings ? { chunks: "f", gate: "20" } : { chunks: "12", gate: "23" },
  );
  if (!settings) f.row("4", f.router("$L10", "$L11"));
  f.row(settings ? "5" : "6", page);
  finish(f, b, settings ? "23" : "26");
}
