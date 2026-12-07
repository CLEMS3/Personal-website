export type Continent = "europe" | "northAmerica" | "southAmerica" | "africa" | "asia";

export type VisitedCountry = {
  /** ISO 3166-1 numeric code, as used by the world-atlas map data. */
  id: string;
  en: string;
  fr: string;
  continent: Continent;
  lived?: boolean;
  /** A territory of another country: shown on the map and in the list, but not counted as a country. */
  territory?: boolean;
  /** Countries too small for the map outline are drawn as a dot at [longitude, latitude]. */
  point?: [number, number];
};

export const visitedCountries: VisitedCountry[] = [
  { id: "250", en: "France", fr: "France", continent: "europe", lived: true },
  { id: "724", en: "Spain", fr: "Espagne", continent: "europe" },
  { id: "620", en: "Portugal", fr: "Portugal", continent: "europe" },
  { id: "826", en: "United Kingdom", fr: "Royaume-Uni", continent: "europe" },
  { id: "056", en: "Belgium", fr: "Belgique", continent: "europe" },
  { id: "528", en: "Netherlands", fr: "Pays-Bas", continent: "europe" },
  { id: "276", en: "Germany", fr: "Allemagne", continent: "europe" },
  { id: "756", en: "Switzerland", fr: "Suisse", continent: "europe" },
  { id: "040", en: "Austria", fr: "Autriche", continent: "europe" },
  { id: "380", en: "Italy", fr: "Italie", continent: "europe" },
  { id: "492", en: "Monaco", fr: "Monaco", continent: "europe", point: [7.42, 43.74] },
  { id: "336", en: "Vatican City", fr: "Vatican", continent: "europe", point: [12.45, 41.9] },
  { id: "840", en: "United States", fr: "États-Unis", continent: "northAmerica", lived: true },
  { id: "630", en: "Puerto Rico", fr: "Porto Rico", continent: "northAmerica", territory: true, point: [-66.5, 18.2] },
  { id: "604", en: "Peru", fr: "Pérou", continent: "southAmerica" },
  { id: "788", en: "Tunisia", fr: "Tunisie", continent: "africa" },
  { id: "834", en: "Tanzania", fr: "Tanzanie", continent: "africa" },
  { id: "156", en: "China", fr: "Chine", continent: "asia" },
  { id: "764", en: "Thailand", fr: "Thaïlande", continent: "asia" },
  { id: "702", en: "Singapore", fr: "Singapour", continent: "asia", point: [103.82, 1.35] },
  { id: "360", en: "Indonesia", fr: "Indonésie", continent: "asia" },
];

export const continentOrder: Continent[] = ["europe", "northAmerica", "southAmerica", "africa", "asia"];

export type RunningRecord = {
  key: "5k" | "10k" | "15k" | "half" | "30k" | "marathon";
  km: number;
  /** Finish time in seconds. */
  seconds: number;
};

const hms = (h: number, m: number, s: number) => h * 3600 + m * 60 + s;

export const runningRecords: RunningRecord[] = [
  { key: "5k", km: 5, seconds: hms(0, 20, 7) },
  { key: "10k", km: 10, seconds: hms(0, 41, 28) },
  { key: "15k", km: 15, seconds: hms(1, 4, 0) },
  { key: "half", km: 21.0975, seconds: hms(1, 35, 18) },
  { key: "30k", km: 30, seconds: hms(2, 25, 39) },
  { key: "marathon", km: 42.195, seconds: hms(3, 37, 24) },
];

/** 1:35:18 for times over an hour, 20:07 below. */
export function formatDuration(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = Math.round(total % 60);
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  return `${h > 0 ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

/** Average pace per kilometre, e.g. 4:31. */
export function formatPace(r: RunningRecord): string {
  return formatDuration(Math.round(r.seconds / r.km));
}
