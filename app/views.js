// Page renderers. Each route returns the HTML for #view; app.js swaps it
// in on every hash change and wires the controls the page offers.
// All figures come from data.js, each with its source and year.

import {
  INDICATORS,
  GDP_GROWTH,
  GDP_NOMINAL,
  SECTOR_SHARES_2023,
  SECTOR_GROWTH_2024,
  ISLANDS,
  PROVINCES_TOP10,
  HDI_SERIES,
  HDI_COMPONENTS_2024,
  LABOUR_2024,
  SOURCES,
} from "./data.js";
import { barChart, lineChart } from "./charts.js";

function sourceLine(source, year) {
  return `<p class="src">Source: ${source}${year ? ` · ${year}` : ""}</p>`;
}

function indicatorCard(ind) {
  return `<article class="card stat">
    <p class="stat-label">${ind.label}</p>
    <p class="stat-value">${ind.value}</p>
    <p class="stat-unit">${ind.unit}</p>
    <p class="stat-note">${ind.note}</p>
    ${sourceLine(ind.source, ind.year)}
  </article>`;
}

function sectionHead(kicker, title, blurb) {
  return `<header class="page-head"><p class="kicker">${kicker}</p><h2>${title}</h2><p class="lede">${blurb}</p></header>`;
}

// ---------------- Overview ----------------

export function viewOverview() {
  const growth = lineChart(
    GDP_GROWTH.map((d) => ({ x: String(d.year), y: d.growth })),
    (v) => `${v.toFixed(2).replace(/\.00$/, "")}%`,
    { title: "Real GDP growth, Indonesia, 2019 to 2024" },
  );
  const provinces = barChart(
    PROVINCES_TOP10.slice(0, 6).map((p) => ({ label: p.province, value: p.population })),
    (v) => `${v.toFixed(0)}m`,
    { title: "Most populous provinces, 2024", labelWidth: 120 },
  );
  return `
  ${sectionHead("Indonesia · 2024 in numbers", "One country, 281.6 million people.", "The headline figures for Indonesia, all from Badan Pusat Statistik (BPS) releases. Every number on this site names its source and its year — nothing here is estimated by us.")}
  <div class="grid stats-grid">${INDICATORS.map(indicatorCard).join("")}</div>

  <div class="grid two">
    <section class="panel">
      <h3>Growth held above 5% — except the pandemic year</h3>
      <p>Real GDP growth, percent year on year. The economy contracted 2.07% in 2020, then grew 3.70% in 2021, 5.31% in 2022, 5.05% in 2023 and 5.03% in 2024.</p>
      ${growth}
      ${sourceLine("BPS national accounts, BRS 5 Feb 2025", 2024)}
    </section>
    <section class="panel">
      <h3>Where people live</h3>
      <p>Six most populous provinces, million people, mid-2024. Three provinces on Java alone hold 130 million people — more than most countries.</p>
      ${provinces}
      ${sourceLine("BPS population projection 2020–2050", 2024)}
    </section>
  </div>

  <section class="panel">
    <h3>Explore the numbers</h3>
    <nav class="explore">
      <a href="#/population"><strong>Population</strong><span>281.6m people across 38 provinces and five big island groups.</span></a>
      <a href="#/economy"><strong>Economy</strong><span>Rp22,139 trillion of GDP, and which industries it comes from.</span></a>
      <a href="#/people"><strong>People</strong><span>Health, schooling and work: HDI 75.02, unemployment 4.91%.</span></a>
      <a href="#/sources"><strong>Sources</strong><span>Every figure traced to the BPS release that published it.</span></a>
    </nav>
  </section>`;
}

// ---------------- Population ----------------

export function viewPopulation(state) {
  const q = (state.query || "").toLowerCase();
  const rows = PROVINCES_TOP10.filter(
    (p) => !q || p.province.toLowerCase().includes(q) || p.island.toLowerCase().includes(q),
  );
  const sorted = [...rows].sort((a, b) =>
    state.sort === "name" ? a.province.localeCompare(b.province) : b.population - a.population,
  );
  const islands = barChart(
    ISLANDS.map((i) => ({ label: i.island, value: i.population })),
    (v) => `${v.toFixed(0)}m`,
    { title: "Population by island group, 2024", labelWidth: 120 },
  );
  return `
  ${sectionHead("Population", "281.6 million people, unevenly spread.", "BPS puts Indonesia's mid-2024 population at 281.6 million — the world's fourth largest — growing about 1% a year. Java alone holds 54% of everyone, on 7% of the land.")}
  <div class="grid two">
    <section class="panel">
      <h3>Population by island group</h3>
      <p>Million people, mid-2024. “Other islands” covers Bali, Nusa Tenggara, Maluku and the smaller islands.</p>
      ${islands}
      ${sourceLine("BPS population projection 2020–2050", 2024)}
    </section>
    <section class="panel facts">
      <h3>At a glance</h3>
      <dl>
        <dt>2020 census</dt><dd>270.2 million people (Sep 2020)</dd>
        <dt>Mid-2024</dt><dd>281.6 million (BPS projection)</dd>
        <dt>Density</dt><dd>about 149 people per km²</dd>
        <dt>Java's share</dt><dd>55.9% of the population (Dukcapil, Semester I 2024)</dd>
        <dt>Growth</dt><dd>+1.04% a year, 2023 to 2024</dd>
        <dt>World rank</dt><dd>4th most populous country</dd>
      </dl>
      ${sourceLine("BPS; Dukcapil Kemendagri", 2024)}
    </section>
  </div>

  <section class="panel">
    <h3>Ten most populous provinces</h3>
    <p>Use the search box to filter the table, or click a column heading to sort it. West Java alone has 50.35 million residents — more than Spain.</p>
    <div class="controls">
      <label>Search provinces <input id="prov-search" type="search" placeholder="Type a province or island…" value="${state.query || ""}"></label>
    </div>
    <table class="data">
      <thead><tr>
        <th><button data-sort="name">Province ${state.sort === "name" ? "▲" : ""}</button></th>
        <th><button data-sort="pop">Population (million) ${state.sort !== "name" ? "▼" : ""}</button></th>
        <th>Island</th>
      </tr></thead>
      <tbody>
        ${sorted.map((p) => `<tr><td>${p.province}</td><td>${p.population.toFixed(2)}</td><td>${p.island}</td></tr>`).join("") || `<tr><td colspan="3">No province matches “${state.query}”.</td></tr>`}
      </tbody>
    </table>
    <p>These ten provinces hold ${PROVINCES_TOP10.reduce((s, p) => s + p.population, 0).toFixed(2)} million people — ${((PROVINCES_TOP10.reduce((s, p) => s + p.population, 0) / 281.6) * 100).toFixed(1)}% of the country.</p>
    ${sourceLine("BPS population projection 2020–2050", 2024)}
  </section>`;
}

// ---------------- Economy ----------------

export function viewEconomy(state) {
  const metric = state.metric || "growth";
  const chart =
    metric === "nominal"
      ? lineChart(
          GDP_NOMINAL.map((d) => ({ x: String(d.year), y: d.value })),
          (v) => `Rp${Math.round(v).toLocaleString("en-US")}`,
          { title: "Nominal GDP, Rp trillion, 2019 to 2024", color: "#b45309" },
        )
      : lineChart(
          GDP_GROWTH.map((d) => ({ x: String(d.year), y: d.growth })),
          (v) => `${v.toFixed(2).replace(/\.00$/, "")}%`,
          { title: "Real GDP growth, percent, 2019 to 2024" },
        );
  const shares = barChart(
    SECTOR_SHARES_2023.slice(0, 8).map((s) => ({ label: s.sector, value: s.share })),
    (v) => `${v.toFixed(1)}%`,
    { title: "Share of GDP by industry, 2023", labelWidth: 210 },
  );
  const growth = barChart(
    SECTOR_GROWTH_2024.map((s) => ({ label: s.sector, value: s.growth })),
    (v) => `${v.toFixed(1)}%`,
    { title: "Real growth by industry, 2024", labelWidth: 210, color: "#b45309" },
  );
  return `
  ${sectionHead("Economy", "A Rp22,139 trillion economy, still growing at 5%.", "Indonesia is Southeast Asia's largest economy. Growth was 5.03% in 2024 — a touch slower than 2023's 5.05% — and GDP per person reached US$4,960.")}
  <section class="panel">
    <h3>GDP, 2019–2024</h3>
    <p>Switch the chart between real growth and nominal size. Both series are BPS national accounts.</p>
    <div class="controls" role="group" aria-label="Choose the GDP series">
      <button data-metric="growth" class="${metric === "growth" ? "active" : ""}">Real growth (%)</button>
      <button data-metric="nominal" class="${metric === "nominal" ? "active" : ""}">Nominal GDP (Rp trillion)</button>
    </div>
    ${chart}
    ${sourceLine("BPS, BRS 5 Feb 2025", 2024)}
  </section>

  <div class="grid two">
    <section class="panel">
      <h3>What the economy is made of</h3>
      <p>Share of nominal GDP by industry, 2023 — the latest full published split. Manufacturing is the largest single industry at 18.67%.</p>
      ${shares}
      ${sourceLine("BPS, PDB by industry, current prices", 2023)}
    </section>
    <section class="panel">
      <h3>Fastest-growing industries, 2024</h3>
      <p>Real growth by industry in 2024. Services led: other services grew 9.80%, transport and storage 8.69%.</p>
      ${growth}
      ${sourceLine("BPS, BRS 5 Feb 2025", 2024)}
    </section>
  </div>

  <section class="panel facts">
    <h3>Prices: the calmest inflation in generations</h3>
    <p>Consumer-price inflation was <strong>1.57% year on year in December 2024</strong> — the lowest calendar-year inflation since BPS first calculated the index in 1958, and inside the government's 2.5% ± 1% target. It was 2.61% a year earlier. Core inflation was 2.26%.</p>
    ${sourceLine("BPS, BRS 2 Jan 2025; Bank Indonesia", 2024)}
  </section>`;
}

// ---------------- People ----------------

export function viewPeople() {
  const hdi = lineChart(
    HDI_SERIES.map((d) => ({ x: String(d.year), y: d.hdi })),
    (v) => v.toFixed(2),
    { title: "Human Development Index, 2020 to 2024" },
  );
  return `
  ${sectionHead("People", "Health, schooling and work are all moving up.", "The Human Development Index reached 75.02 in 2024 — category “High” — up 0.63 points on 2023, with every component improving.")}
  <div class="grid two">
    <section class="panel">
      <h3>Human Development Index, 2020–2024</h3>
      <p>The index has risen every year since 2020: 72.81, 73.16, 73.77, 74.39, then 75.02.</p>
      ${hdi}
      ${sourceLine("BPS, Indeks Pembangunan Manusia", 2024)}
    </section>
    <section class="panel facts">
      <h3>What makes up the 2024 index</h3>
      <dl>
        ${HDI_COMPONENTS_2024.map((c) => `<dt>${c.component}</dt><dd><strong>${c.value}</strong> — ${c.change}</dd>`).join("")}
      </dl>
      ${sourceLine("BPS, IPM release 15 Nov 2024", 2024)}
    </section>
  </div>

  <div class="grid two">
    <section class="panel facts">
      <h3>Work</h3>
      <dl>
        ${LABOUR_2024.map((l) => `<dt>${l.label}</dt><dd><strong>${l.value}</strong> — ${l.note}</dd>`).join("")}
      </dl>
      ${sourceLine("BPS Sakernas, BRS 5 Nov 2024", 2024)}
    </section>
    <section class="panel facts">
      <h3>Poverty</h3>
      <p>The poverty rate was <strong>9.03% in March 2024</strong>, down from 9.36% in 2023 — about 25.2 million people. The poverty line is the minimum monthly spending per person on food and non-food needs, set by BPS from the Susenas survey.</p>
      <p>Unemployment and poverty both fell through 2024 while growth stayed above 5%: the labour market absorbed more of the 152 million-strong workforce, and the poverty rate is now at its lowest since before the pandemic.</p>
      ${sourceLine("BPS, Profil Kemiskinan, Susenas Mar 2024", 2024)}
    </section>
  </div>`;
}

// ---------------- Sources ----------------

export function viewSources() {
  return `
  ${sectionHead("Sources & method", "Every figure, traced to its release.", "NusaStats adds no estimates of its own. Figures are copied as BPS published them; projections are labelled as projections, and the year of each figure is shown beside it.")}
  <section class="panel">
    <h3>Where each figure comes from</h3>
    <table class="data sources">
      <thead><tr><th>Figure</th><th>Published source</th></tr></thead>
      <tbody>
        ${SOURCES.map((s) => `<tr><td>${s.figure}</td><td>${s.source}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>
  <section class="panel facts">
    <h3>How to read this site</h3>
    <p><strong>Projections.</strong> The 2024 population (281.6 million) is a BPS mid-year projection from the 2020 census, not a count. The 2020 census counted 270.2 million people.</p>
    <p><strong>Nominal vs real.</strong> GDP in rupiah is nominal (current prices); growth rates are real (constant 2010 prices), so the two series answer different questions.</p>
    <p><strong>Years.</strong> Most figures are for 2024, the latest full year published when this site was built. Industry shares use 2023 because that is the latest year with a full published split.</p>
    <p><strong>Language.</strong> Indicator names follow BPS English usage; the original Indonesian terms (e.g. Tingkat Pengangguran Terbuka) are given on the People page where they matter.</p>
  </section>`;
}
