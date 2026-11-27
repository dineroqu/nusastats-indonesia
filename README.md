# NusaStats — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dineroqu/nusastats-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dineroqu/nusastats-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Indonesia's national statistics in one place: population, economy, work and wellbeing — every figure traced to the BPS release that published it.

## What it is

A static site (no build step, no network requests) with five sections:

- **Overview** — eight headline indicators for 2024, GDP growth 2019–2024, and the six most populous provinces.
- **Population** — 281.6 million people by island group, plus a searchable, sortable table of the ten most populous provinces.
- **Economy** — GDP growth vs nominal GDP (switchable chart), industry shares and 2024 industry growth, and the 1.57% inflation story.
- **People** — Human Development Index 2020–2024 with its components, labour force, wages, unemployment and poverty.
- **Sources** — every figure traced to its BPS release, with notes on projections, nominal vs real, and years.

## Run it

Serve `app/` with any static server and open `app/index.html`, or:

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's vendored library.

## Data

All figures are Badan Pusat Statistik (BPS) releases for 2024, cited with source and year on the site itself. Population is a BPS mid-year projection; industry shares use 2023, the latest year with a full published split.

## License

MIT — see `LICENSE`.
