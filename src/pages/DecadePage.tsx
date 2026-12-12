import { useParams } from "react-router-dom";
import Link from "@/lib/Link";
import { getDecades } from "@/data";
import ArchiveList from "@/components/archive/ArchiveList";
import SiteFooter from "@/components/ui/SiteFooter";
import { useMeta } from "@/lib/useMeta";
import NotFound from "@/pages/NotFound";

export default function DecadePage() {
  const { decade = "" } = useParams();
  useMeta({ title: `The ${decade}`, description: `Records from the ${decade} in the UNUTULMAZLAR archive.`, canonical: `/decade/${decade}` });
  const all = getDecades();
  const entry = all.find((d) => d.decade === decade);
  if (!entry) return <NotFound />;
  return (
    <>
      <div className="page">
        <h1 className="page-title t-display">{decade}</h1>
        <nav className="filters" aria-label="Decades">
          <div className="group">
            <span>Decade</span>
            {all.map((d) => (
              <Link key={d.decade} href={`/decade/${d.decade}`} aria-current={d.decade === decade ? "page" : undefined}>
                {d.decade}
              </Link>
            ))}
            <Link href="/archive">Whole archive</Link>
          </div>
        </nav>
        <ArchiveList records={entry.records} />
      </div>
      <SiteFooter />
    </>
  );
}
