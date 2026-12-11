import { Flight } from "./writer.mjs";
import { navigationKeys } from "./navigation-keys.mjs";
import { canvas } from "./routes/canvas.mjs";
import { library } from "./routes/libraries.mjs";
import { homeOrProjects, projectsNavigation } from "./routes/home-projects.mjs";

export function renderFlight(routeName, route, options = {}) {
  const f = new Flight(route, options);
  if (route.group === "canvas") canvas(f, navigationKeys.canvas);
  else if (route.group === "assets" || route.group === "styles") library(f);
  else if (f.mode === "navigation")
    projectsNavigation(f, navigationKeys[routeName]);
  else homeOrProjects(f);
  return f.toString();
}
