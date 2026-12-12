import { useParams } from "react-router-dom";
import Link from "@/lib/Link";
import { getGenres } from "@/data";
import ArchiveList from "@/components/archive/ArchiveList";
import SiteFooter from "@/components/ui/SiteFooter";
import { useMeta } from "@/lib/useMeta";
import NotFound from "@/pages/NotFound";

/** Every branch of the archive has its own page; none is a sub-category of another. */
export default function GenrePage() {
  const { genre = "" } = useParams();
  const all = getGenres();
  const g = all.find((x) => x.slug === genre);
  useMeta(
    g
      ? { title: g.genre, description: `${g.genre} in the UNUTULMAZLAR archive: the records, their artists and their eras.`, canonical: `/genre/${g.slug}` }
      : { title: "Not filed" },
  );
  if (!g) return <NotFound />;
  return (
    <>
      <div className="page">
        <h1 className="page-title t-display" lang="tr">
          {g.genre}
        </h1>
        <p className="page-lede">
          {g.records.length === 1 ? "One record" : `${g.records.length} records`} in the archive so far, in order of time.
        </p>
        <nav className="filters" aria-label="Genres">
          <div className="group">
            <span>Genre</span>
            {all.map((x) => (
              <Link key={x.slug} href={`/genre/${x.slug}`} aria-current={x.slug === g.slug ? "page" : undefined}>
                {x.genre}
              </Link>
            ))}
            <Link href="/archive">Whole archive</Link>
          </div>
        </nav>
        <ArchiveList records={g.records} />
      </div>
      <SiteFooter />
    </>
  );
}
