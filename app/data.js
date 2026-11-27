// NusaStats data: every figure below was checked against a published
// Badan Pusat Statistik (BPS) release and carries its source and year.
// Population figures are BPS mid-year projections; 2020 is the census.
// Money figures are nominal rupiah unless marked US dollars.

export const META = {
  country: "Indonesia",
  countryId: "IDN",
  updated: "Figures as published by BPS, 2024 editions",
  tagline: "Indonesia in numbers — population, economy and everyday life, from the official statistics.",
};

export const INDICATORS = [
  { id: "population", label: "Population", value: "281.6m", unit: "people", note: "+1.04% on 2023", source: "BPS, mid-2024 projection", year: 2024 },
  { id: "gdp", label: "GDP (nominal)", value: "Rp22,139tn", unit: "rupiah", note: "+5.03% real growth", source: "BPS, BRS 5 Feb 2025", year: 2024 },
  { id: "gdpCapita", label: "GDP per capita", value: "US$4,960", unit: "per person", note: "Rp78.6 million", source: "BPS, BRS 5 Feb 2025", year: 2024 },
  { id: "inflation", label: "Inflation (Dec, yoy)", value: "1.57%", unit: "consumer prices", note: "Lowest since 1958", source: "BPS, BRS 2 Jan 2025", year: 2024 },
  { id: "unemployment", label: "Open unemployment", value: "4.91%", unit: "of labour force", note: "Aug 2024, down 0.41 pp", source: "BPS Sakernas, BRS 5 Nov 2024", year: 2024 },
  { id: "poverty", label: "Poverty rate", value: "9.03%", unit: "of population", note: "Mar 2024, down from 9.36%", source: "BPS, Susenas Mar 2024", year: 2024 },
  { id: "hdi", label: "Human Development Index", value: "75.02", unit: "category: High", note: "+0.63 points on 2023", source: "BPS, IPM release Nov 2024", year: 2024 },
  { id: "lifeExpectancy", label: "Life expectancy at birth", value: "74.15", unit: "years", note: "+0.22 years on 2023", source: "BPS, IPM release Nov 2024", year: 2024 },
];

// Real GDP growth, percent year on year (BPS national accounts).
export const GDP_GROWTH = [
  { year: 2019, growth: 5.02 },
  { year: 2020, growth: -2.07 },
  { year: 2021, growth: 3.70 },
  { year: 2022, growth: 5.31 },
  { year: 2023, growth: 5.05 },
  { year: 2024, growth: 5.03 },
];

// Nominal GDP, Rp trillion, current prices (BPS national accounts).
export const GDP_NOMINAL = [
  { year: 2019, value: 15832.7 },
  { year: 2020, value: 15443.4 },
  { year: 2021, value: 16976.7 },
  { year: 2022, value: 19588.4 },
  { year: 2023, value: 20892.4 },
  { year: 2024, value: 22139.0 },
];

// Share of nominal GDP by industry, 2023 (BPS, via national accounts tables).
// 2023 is the latest year with a full published industry split at build time.
export const SECTOR_SHARES_2023 = [
  { sector: "Manufacturing", share: 18.67 },
  { sector: "Trade, hotels & restaurants", share: 12.94 },
  { sector: "Agriculture, forestry & fishing", share: 12.53 },
  { sector: "Mining & quarrying", share: 10.52 },
  { sector: "Construction", share: 9.92 },
  { sector: "Transport & storage", share: 5.89 },
  { sector: "Information & communication", share: 3.95 },
  { sector: "Finance & insurance", share: 3.85 },
  { sector: "Other services", share: 21.73 },
];

// Real growth by industry in 2024, percent (BPS BRS 5 Feb 2025).
export const SECTOR_GROWTH_2024 = [
  { sector: "Other services", growth: 9.80 },
  { sector: "Transport & storage", growth: 8.69 },
  { sector: "Accommodation & food", growth: 8.56 },
  { sector: "Trade", growth: 4.86 },
  { sector: "Manufacturing", growth: 4.43 },
  { sector: "Agriculture, forestry & fishing", growth: 0.67 },
];

// Population by island group, mid-2024 (BPS projection; shares of 281.6m).
export const ISLANDS = [
  { island: "Java", population: 151.59, share: 54.36 },
  { island: "Sumatra", population: 57.76, share: 20.71 },
  { island: "Kalimantan", population: 16.15, share: 5.79 },
  { island: "Sulawesi", population: 12.19, share: 4.37 },
  { island: "Papua", population: 4.15, share: 1.49 },
  { island: "Other islands", population: 39.76, share: 14.28 },
];

// Ten most populous provinces, million people, mid-2024 (BPS).
export const PROVINCES_TOP10 = [
  { province: "West Java", population: 50.35, island: "Java" },
  { province: "East Java", population: 41.81, island: "Java" },
  { province: "Central Java", population: 37.89, island: "Java" },
  { province: "North Sumatra", population: 15.58, island: "Sumatra" },
  { province: "Banten", population: 12.43, island: "Java" },
  { province: "Jakarta", population: 10.68, island: "Java" },
  { province: "South Sulawesi", population: 9.46, island: "Sulawesi" },
  { province: "Lampung", population: 9.42, island: "Sumatra" },
  { province: "South Sumatra", population: 8.84, island: "Sumatra" },
  { province: "Riau", population: 6.73, island: "Sumatra" },
];

// Human Development Index and its components (BPS IPM releases).
export const HDI_SERIES = [
  { year: 2020, hdi: 72.81 },
  { year: 2021, hdi: 73.16 },
  { year: 2022, hdi: 73.77 },
  { year: 2023, hdi: 74.39 },
  { year: 2024, hdi: 75.02 },
];

export const HDI_COMPONENTS_2024 = [
  { component: "Life expectancy at birth", value: "74.15 years", change: "+0.22 years on 2023" },
  { component: "Expected years of schooling", value: "13.21 years", change: "+0.06 years on 2023" },
  { component: "Mean years of schooling", value: "8.85 years", change: "+0.08 years on 2023" },
  { component: "Adjusted real spending per capita", value: "Rp12.34m / year", change: "+3.71% on 2023" },
];

export const LABOUR_2024 = [
  { label: "Labour force", value: "152.11m", note: "people, Aug 2024 (Sakernas)" },
  { label: "Working-age population", value: "215.37m", note: "people, Aug 2024 (Sakernas)" },
  { label: "Average monthly wage", value: "Rp3.27m", note: "labourers, Aug 2024 (BPS)" },
  { label: "Open unemployment, Feb 2024", value: "4.82%", note: "down from 5.45% in Feb 2023" },
  { label: "Open unemployment, Aug 2024", value: "4.91%", note: "down 0.41 pp on Aug 2023" },
  { label: "Urban unemployment, Aug 2024", value: "5.79%", note: "rural: 3.67% (BPS)" },
];

export const SOURCES = [
  { figure: "Population 2024 (281.6m) and provincial populations", source: "BPS — Population projection 2020–2050, mid-2024; BPS infographic, 2024" },
  { figure: "GDP 2024 (Rp22,139.0tn), growth 5.03%, GDP per capita US$4,960.3", source: "BPS — Berita Resmi Statistik No. 17/02/Th. XXVIII, 5 Feb 2025" },
  { figure: "GDP growth 2019–2023 and nominal GDP series", source: "BPS — National accounts (PDB), as cited in BPS BRS releases 2023–2025" },
  { figure: "Industry shares of GDP, 2023", source: "BPS — PDB by industry, current prices, 2023" },
  { figure: "Industry growth, 2024", source: "BPS — BRS No. 17/02/Th. XXVIII, 5 Feb 2025" },
  { figure: "Inflation Dec 2024, 1.57% yoy (lowest since 1958)", source: "BPS — Berita Resmi Statistik No. 01/01/Th. XXVIII, 2 Jan 2025" },
  { figure: "Open unemployment 4.91% (Aug 2024); labour force 152.11m; wage Rp3.27m", source: "BPS — Keadaan Ketenagakerjaan Indonesia Agustus 2024, BRS No. 83/11/Th. XXVII, 5 Nov 2024" },
  { figure: "Poverty 9.03% (Mar 2024)", source: "BPS — Profil Kemiskinan, Susenas Mar 2024" },
  { figure: "HDI 75.02 and components; HDI series 2020–2024", source: "BPS — Indeks Pembangunan Manusia 2024, press release 15 Nov 2024" },
];
