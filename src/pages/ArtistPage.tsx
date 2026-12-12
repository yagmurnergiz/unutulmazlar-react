import { useParams } from "react-router-dom";
import Link from "@/lib/Link";
import { SITE, formatYears, getArtistRecords } from "@/data";
import ArchiveList from "@/components/archive/ArchiveList";
import SiteFooter from "@/components/ui/SiteFooter";
import { ClaimText, Cite } from "@/components/chapters/Cite";
import { JsonLd } from "@/lib/seo";
import { useMeta } from "@/lib/useMeta";
import NotFound from "@/pages/NotFound";

export default function ArtistPage() {
  const { slug = "" } = useParams();
  const records = getArtistRecords(slug);
  const rec = records[0];
  useMeta(rec ? { title: rec.artist.name, description: rec.artist.biography[0]?.text, canonical: `/artist/${slug}` } : { title: "Not filed" });
  if (!rec) return <NotFound />;
  const a = rec.artist;
  const isGroup = a.roles.includes("Band");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": isGroup ? "MusicGroup" : "Person",
          name: a.name,
          url: `${SITE.url}/artist/${slug}`,
          birthDate: isGroup ? undefined : a.birth,
          deathDate: isGroup ? undefined : a.death,
        }}
      />
      <div className="page">
        <h1 className="page-title t-display" lang="tr">{a.name}</h1>
        <p className="page-lede">
          {[formatYears(a.birth, a.death), a.roles.join(", ")].filter(Boolean).join(". ")}
        </p>
        <div className="artist-page-grid">
          <div className="col prose" style={{ marginTop: 0 }}>
            {a.image && (
              <figure className="artist-figure">
                <img src={a.image} alt={a.name} loading="lazy" />
                {a.imageCredit && <figcaption>{a.imageCredit}</figcaption>}
              </figure>
            )}
            {a.biography.map((c, i) => (
              <p key={i}>
                <ClaimText claim={c} record={rec} />
              </p>
            ))}
            {a.significance && (
              <p>
                <ClaimText claim={a.significance} record={rec} />
              </p>
            )}
          </div>
          <div className="col">
            {rec.timeline?.length ? (
              <ol className="vtimeline" aria-label="Timeline">
                {rec.timeline.map((t) => (
                  <li key={`${t.year}-${t.title}`}>
                    <span className="y">{t.year}</span>
                    <span>
                      <span className="t">{t.title}</span>
                      {t.detail && (
                        <span className="d">
                          {t.detail}
                          <Cite ids={t.sourceIds} record={rec} />
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
        <h2 className="t-label" style={{ margin: "14vh 0 1rem" }}>
          In the archive
        </h2>
        <ArchiveList records={records} />
        <section className="prose">
          <p>
            <Link href={`/record/${rec.slug}`}>Enter {rec.song.title}</Link>
          </p>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
