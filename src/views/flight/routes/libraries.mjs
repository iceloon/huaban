import { baseStyleKeys } from "../../routes.mjs";
import { child, segment, U } from "../writer.mjs";
import { boundaries, finish, pageClient } from "../boundaries.mjs";

// Assets and styles share the same library shell. A prefetch response is a
// *different* request tree (inline head, short router props and stream flags).
export function library(f) {
  const styles = f.route.group === "styles",
    pre = f.prefetch;
  f.layoutClients(pre ? "8" : "6");
  const gate = pre ? (styles ? "1e" : "20") : styles ? "1a" : "1c";
  const page = pageClient(f, { chunks: pre ? "17" : "13", gate });
  const b = boundaries(f, pre ? (styles ? "22" : "23") : styles ? "1e" : "1f");
  f.hints([...baseStyleKeys, ...(f.route.styles ?? [])], { fontHints: !pre });
  if (pre) {
    f.control("5", "X");
    f.control("5", "C");
    f.control("6", "X");
  } else f.control("4", "X");
  const leaf = child("$1", [page, f.css(f.route.styles), b.node], "c");
  f.row(
    pre ? "16" : "12",
    segment(
      "__PAGE__",
      leaf,
      pre ? { h: 160, p: "$@" + b.pageReady, stream: "$6" } : { h: 512 },
    ),
  );
  f.row(
    pre ? "14" : "11",
    segment(
      f.route.group,
      child("$1", [null, f.router()], "c"),
      pre
        ? { h: 96, p: "$@15", v: "$5", stream: "$6", c: "$Q16" }
        : { h: 512, v: "$4", c: "$Q12" },
    ),
  );
  f.row(pre ? "7" : "5", f.layout());
  if (pre) {
    f.row(
      "0",
      f.prefetchRoot(b.head, {
        ready: "$@" + b.ready,
        action: "$@" + b.action,
        update: "$@" + b.update,
      }),
    );
    f.row(b.result, null);
    f.row("6", 300);
    f.row(b.update, true);
    f.control("6", "C");
    f.row(b.action, 0);
    for (const stream of ["15", "13", "4", b.ready, b.pageReady])
      f.row(stream, U);
  } else {
    f.row("0", f.documentRoot(b.head, b.globalError));
    f.control("4", "C");
    finish(f, b, styles ? "28" : "29");
  }
}
