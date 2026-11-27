// Router and controls. Hash routes: #/ (overview), #/population,
// #/economy, #/people, #/sources. Unknown hashes fall back to the overview.
// The population page keeps its table state (search text, sort order) in
// this module; the economy page keeps its chart metric here too.

import { viewOverview, viewPopulation, viewEconomy, viewPeople, viewSources } from "./views.js";

const view = document.getElementById("view");
const navLinks = [...document.querySelectorAll(".nav a")];

const popState = { query: "", sort: "pop" };
const econState = { metric: "growth" };

const ROUTES = {
  "": viewOverview,
  population: () => viewPopulation(popState),
  economy: () => viewEconomy(econState),
  people: viewPeople,
  sources: viewSources,
};

function route() {
  const hash = (location.hash || "#/").replace(/^#\/?/, "");
  const render = ROUTES[hash] || viewOverview;
  view.innerHTML = render();
  const key = ROUTES[hash] ? hash : "";
  navLinks.forEach((a) => a.classList.toggle("current", a.dataset.route === key));
  window.scrollTo(0, 0);
}

// Controls are wired by delegation on #view, so they survive re-renders.
view.addEventListener("click", (event) => {
  const sortButton = event.target.closest("th button[data-sort]");
  if (sortButton) {
    popState.sort = sortButton.dataset.sort;
    route();
    const input = document.getElementById("prov-search");
    if (input) input.focus();
    return;
  }
  const metricButton = event.target.closest("button[data-metric]");
  if (metricButton) {
    econState.metric = metricButton.dataset.metric;
    route();
  }
});

view.addEventListener("input", (event) => {
  if (event.target.id === "prov-search") {
    popState.query = event.target.value;
    const keepFocus = event.target.value;
    route();
    const input = document.getElementById("prov-search");
    if (input) {
      input.focus();
      input.setSelectionRange(keepFocus.length, keepFocus.length);
    }
  }
});

window.addEventListener("hashchange", route);
route();
