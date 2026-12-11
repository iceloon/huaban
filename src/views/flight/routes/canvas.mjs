import { baseStyleKeys } from "../../routes.mjs";
import {
  child,
  metaOutlet,
  projectParam,
  projectRoot,
  segment,
} from "../writer.mjs";
import { boundaries, finish } from "../boundaries.mjs";

// The old server performs __PROJECT_ID__ substitution at request time in both
// representations; no live project identity is needed at build time.
export function canvas(f, keyBase) {
  if (f.mode === "navigation") {
    f.row("4", "$Sreact.fragment");
    f.client("5", 57121, "");
    f.client("6", 74581, "");
    f.client("9", 61304, "ClientPageRoot");
    f.chunks("a");
    f.page("22");
    const b = boundaries(f, "23");
    f.hints(f.route.styles);
    f.control("7", "X");
    f.row(
      "8",
      segment(
        "__PAGE__",
        child(
          "$4",
          [projectRoot("$L9", "$22"), f.css(f.route.styles), b.node],
          "c",
        ),
      ),
    );
    f.row(
      "3",
      segment(projectParam, child("$4", [null, f.router("$L5", "$L6")], "c"), {
        v: "$7",
        c: "$Q8",
      }),
    );
    f.row("2", segment("projects", null, { h: 0, p: true, c: "$Q3" }));
    f.row("1", segment("(canvas)", null, { h: 16, p: true, c: "$Q2" }));
    f.row(
      "0",
      f.navigationRoot({
        ...b.head,
        fragment: "$4",
        viewportKey: keyBase + "v",
        metadataKey: keyBase + "m",
      }),
    );
    f.control("7", "C");
    finish(f, b, "2c");
    return;
  }
  f.layoutClients("6");
  f.client("15", 61304, "ClientPageRoot");
  f.chunks("16");
  f.page("29");
  f.row("2b", "ViewportBoundary");
  f.client("2c", 90484, "$2b");
  f.row("2e", "MetadataBoundary");
  f.client("2f", 90484, "$2e");
  f.row("30", "$Sreact.suspense");
  f.client("32", 27123, "default", null, true);
  f.hints([...baseStyleKeys, ...f.route.styles], { fontHints: true });
  f.control("4", "X");
  f.row(
    "14",
    segment(
      "__PAGE__",
      child(
        "$1",
        [projectRoot("$L15", "$29"), f.css(f.route.styles), "$L2a"],
        "c",
      ),
    ),
  );
  f.row(
    "13",
    segment(projectParam, child("$1", [null, f.router()], "c"), {
      v: "$4",
      c: "$Q14",
    }),
  );
  f.row(
    "11",
    segment("projects", child("$1", [null, "$L12"], "c"), { c: "$Q13" }),
  );
  f.row("5", f.layout());
  f.row(
    "0",
    f.documentRoot(
      {
        viewport: "$L2c",
        viewportValue: "$L2d",
        metadata: "$L2f",
        suspense: "$30",
        metadataValue: "$L31",
      },
      "$32",
    ),
  );
  f.client("33", 90484, "OutletBoundary");
  f.control("4", "C");
  f.row("2a", metaOutlet("$L33", "$30", "$@34"));
  f.row("12", f.router());
  f.row("2d", f.viewport());
  f.client("35", 86869, "IconMark");
  f.row("31", f.metadata("$L35"));
  f.row("34", null);
}
