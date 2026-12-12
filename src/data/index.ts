import { RECORDS, FEATURED_SLUG } from "./records";
import type { MediaFormat, RecordEntry } from "./types";

export * from "./types";
export { RECORDS, FEATURED_SLUG };

export const SITE = {
  name: "UNUTULMAZLAR",
  subtitle: "Türkiye'nin ses hafızası",
  tagline: "Stories pressed into time.",
  description: "An interactive museum of Türkiye's musical memory: songs, artists, the physical records that carried them and the eras around them.",
  url: import.meta.env.VITE_SITE_URL ?? "https://unutulmazlar.example",
  locale: "tr_TR",
} as const;

export function getRecord(slug: string): RecordEntry | undefined {
  return RECORDS.find((r) => r.slug === slug);
}

export function indexOfSlug(slug: string): number {
  const i = RECORDS.findIndex((r) => r.slug === slug);
  return i < 0 ? 0 : i;
}

export function getFeatured(): RecordEntry {
  return getRecord(FEATURED_SLUG) ?? RECORDS[0];
}

/** KEEP DIGGING: every other record in the archive, oldest first. */
export function getDigList(record: RecordEntry): RecordEntry[] {
  return byChronology(RECORDS.filter((r) => r.slug !== record.slug));
}

/** Where the dig starts: the first record from the same year or later, so the visitor walks on through time. */
export function digStartIndex(record: RecordEntry, list: RecordEntry[]): number {
  const i = list.findIndex((r) => sortYear(r) >= sortYear(record));
  return i < 0 ? list.length - 1 : i;
}

/** A year when the sources give one, otherwise the period they support. */
export function displayYear(record: RecordEntry): string {
  if (record.song.year) return String(record.song.year);
  if (record.song.period) return record.song.period;
  return "Date under research";
}

/** Sorting and grouping use the song year, or the era the record belongs to. */
export function sortYear(record: RecordEntry): number {
  return record.song.year ?? record.era.year;
}

export function decadeOf(year: number): string {
  return `${Math.floor(year / 10) * 10}s`;
}

export function recordDecade(record: RecordEntry): string {
  return decadeOf(sortYear(record));
}

export const FORMAT_LABEL: Record<MediaFormat, string> = {
  shellac78: "Shellac 78",
  single45: "45 rpm",
  lp: "LP",
  cassette: "Cassette",
  cd: "CD",
};

export function slugify(s: string): string {
  return normalize(s).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export interface ArtistSummary {
  slug: string;
  name: string;
  records: RecordEntry[];
}

export function getArtists(): ArtistSummary[] {
  const map = new Map<string, ArtistSummary>();
  for (const r of RECORDS) {
    const a = map.get(r.artist.slug) ?? { slug: r.artist.slug, name: r.artist.name, records: [] };
    a.records.push(r);
    map.set(r.artist.slug, a);
  }
  return [...map.values()];
}

export function getArtistRecords(slug: string): RecordEntry[] {
  return RECORDS.filter((r) => r.artist.slug === slug);
}

export function byChronology(records: RecordEntry[]): RecordEntry[] {
  return [...records].sort((a, b) => sortYear(a) - sortYear(b));
}

export function getDecades(): { decade: string; records: RecordEntry[] }[] {
  const map = new Map<string, RecordEntry[]>();
  for (const r of RECORDS) {
    const d = recordDecade(r);
    map.set(d, [...(map.get(d) ?? []), r]);
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([decade, records]) => ({ decade, records: byChronology(records) }));
}

export function getGenres(): { genre: string; slug: string; records: RecordEntry[] }[] {
  const map = new Map<string, RecordEntry[]>();
  for (const r of RECORDS) for (const g of r.song.genre) map.set(g, [...(map.get(g) ?? []), r]);
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "tr"))
    .map(([genre, records]) => ({ genre, slug: slugify(genre), records: byChronology(records) }));
}

export function getFormats(): { format: MediaFormat; label: string; records: RecordEntry[] }[] {
  const order: MediaFormat[] = ["shellac78", "single45", "lp", "cassette", "cd"];
  return order
    .map((format) => ({ format, label: FORMAT_LABEL[format], records: byChronology(RECORDS.filter((r) => r.media.format === format)) }))
    .filter((f) => f.records.length > 0);
}

/** Turkish-aware, accent-insensitive normalisation for search. */
export function normalize(s: string): string {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function searchRecords(query: string): RecordEntry[] {
  const q = normalize(query.trim());
  if (!q) return RECORDS;
  const terms = q.split(/\s+/);
  return RECORDS.filter((r) => {
    const hay = normalize(
      [
        r.song.title,
        r.artist.name,
        displayYear(r),
        recordDecade(r),
        r.song.album ?? "",
        ...r.song.genre,
        r.era.city ?? "",
        FORMAT_LABEL[r.media.format],
      ].join(" "),
    );
    return terms.every((t) => hay.includes(t));
  });
}

export function formatYears(birth?: string, death?: string): string | null {
  const b = birth?.slice(0, 4);
  const d = death?.slice(0, 4);
  if (!b && !d) return null;
  return `${b ?? "?"}–${d ?? ""}`.replace(/–$/, "");
}
