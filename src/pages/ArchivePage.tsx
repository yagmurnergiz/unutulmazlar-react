import { useSearchParams } from "react-router-dom";
import Link from "@/lib/Link";
import { RECORDS, byChronology, getDecades, getFormats, getGenres, normalize } from "@/data";
import ArchiveList from "@/components/archive/ArchiveList";
import SiteFooter from "@/components/ui/SiteFooter";
import { useMeta } from "@/lib/useMeta";

type Search = { genre?: string; format?: string; order?: string };

/**
 * The archive as a catalogue, not a grid. Filter by genre and by the
 * physical medium the song first reached listeners on; order by catalogue
 * number or by time. (Filtreler URL sorgu parametrelerinde tutulur.)
 */
export default function ArchivePage() {
  useMeta({ title: "Archive", description: "Every record in UNUTULMAZLAR, by decade, genre, artist and physical format.", canonical: "/archive" });
  const [params] = useSearchParams();
  const genre = params.get("genre") ?? undefined;
  const format = params.get("format") ?? undefined;
  const order = params.get("order") ?? undefined;
  const genres = getGenres();
  const formats = getFormats();
  let records = RECORDS;
  if (genre) records = records.filter((r) => r.song.genre.some((g) => normalize(g) === normalize(genre)));
  if (format) records = records.filter((r) => r.media.format === format);
  records = order === "time" ? byChronology(records) : [...records].sort((a, b) => a.catalogue.localeCompare(b.catalogue));

  const q = (p: Search) => {
    const s = new URLSearchParams();
    const merged = { genre, format, order, ...p };
    Object.entries(merged).forEach(([k, v]) => v && s.set(k, v));
    const str = s.toString();
    return str ? `/archive?${str}` : "/archive";
  };

  return (
    <>
      <div className="page">
        <h1 className="page-title t-display">Archive</h1>
        <p className="page-lede">
          {RECORDS.length} records, from a shellac tango of the early 1930s to the LPs of the 1980s. Each one opens into its song, its story, its artist and its year.
        </p>
        <nav className="filters" aria-label="Filter the archive">
          <div className="group">
            <span>Genre</span>
            <Link href={q({ genre: undefined })} aria-current={!genre ? "page" : undefined}>
              All
            </Link>
            {genres.map((g) => (
              <Link key={g.slug} href={q({ genre: g.genre })} aria-current={genre && normalize(genre) === normalize(g.genre) ? "page" : undefined}>
                {g.genre}
              </Link>
            ))}
          </div>
          <div className="group">
            <span>Medium</span>
            <Link href={q({ format: undefined })} aria-current={!format ? "page" : undefined}>
              All
            </Link>
            {formats.map((f) => (
              <Link key={f.format} href={q({ format: f.format })} aria-current={format === f.format ? "page" : undefined}>
                {f.label}
              </Link>
            ))}
          </div>
          <div className="group">
            <span>Decade</span>
            {getDecades().map((d) => (
              <Link key={d.decade} href={`/decade/${d.decade}`}>
                {d.decade}
              </Link>
            ))}
          </div>
          <div className="group">
            <span>Order</span>
            <Link href={q({ order: undefined })} aria-current={order !== "time" ? "page" : undefined}>
              Catalogue
            </Link>
            <Link href={q({ order: "time" })} aria-current={order === "time" ? "page" : undefined}>
              Through time
            </Link>
          </div>
        </nav>
        {records.length ? (
          <ArchiveList records={records} />
        ) : (
          <p className="page-lede">
            Nothing filed under that combination yet. <Link href="/archive">Show the whole archive</Link>.
          </p>
        )}
      </div>
      <SiteFooter />
    </>
  );
}
