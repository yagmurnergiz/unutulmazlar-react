
import Link from "@/lib/Link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { RecordEntry } from "@/data/types";
import { formatYears } from "@/data";
import { useExperience } from "@/store/experienceStore";
import { useReveal } from "@/hooks/useReveal";
import { Cite, ClaimText } from "./Cite";

/**
 * 03 THE ARTIST. The portrait (in WebGL) stands between two lines of type:
 * the first name is set behind it, the surname in front. Then a short
 * biography and a timeline that moves sideways as you scroll down.
 */
export default function ArtistChapter({ record }: { record: RecordEntry }) {
  const root = useRef<HTMLElement>(null);
  const railWrap = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  const progress = useRef<HTMLElement>(null);
  const reduced = useExperience((s) => s.reducedMotion);
  const webgl = useExperience((s) => s.webgl);
  const [current, setCurrent] = useState(record.song.year ?? record.timeline?.[0]?.year ?? 0);
  const { artist } = record;
  const years = formatYears(artist.birth, artist.death);
  const [first, last] = artist.nameSplit;
  useReveal(root, [record.slug]);

  // name assembly around the portrait
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ".artist-stage", start: "top 80%", end: "40% top", scrub: reduced ? true : 0.8 },
        })
        .fromTo(".artist-name.first", { opacity: 0, yPercent: reduced ? 0 : 30 }, { opacity: 1, yPercent: 0 }, 0)
        .fromTo(".artist-name.last", { opacity: 0, yPercent: reduced ? 0 : -24 }, { opacity: 1, yPercent: 0 }, 0.15)
        .fromTo(".artist-caption, .artist-roles, .artist-wall-label", { opacity: 0 }, { opacity: 1 }, 0.4);
    }, el);
    return () => ctx.revert();
  }, [reduced, record.slug]);

  // horizontal timeline driven by vertical scroll (desktop only)
  useEffect(() => {
    const wrap = railWrap.current;
    const r = rail.current;
    if (!wrap || !r || !record.timeline?.length) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 761px)", () => {
      const distance = () => Math.max(0, r.scrollWidth - window.innerWidth + 64);
      wrap.style.setProperty("--track-extra", `${Math.round(distance() * 1.1)}px`);
      const items = gsap.utils.toArray<HTMLElement>("li", r);
      const tween = gsap.to(r, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: reduced ? true : 0.6,
          invalidateOnRefresh: true,
          onRefresh: () => wrap.style.setProperty("--track-extra", `${Math.round(distance() * 1.1)}px`),
          onUpdate: (self) => {
            if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`;
            const idx = Math.min(items.length - 1, Math.floor(self.progress * items.length));
            const y = Number(items[idx]?.dataset.year);
            if (y) setCurrent((c) => (c === y ? c : y));
          },
        },
      });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, [reduced, record.slug, record.timeline?.length]);

  return (
    <section ref={root} id="artist" data-chapter="artist" className="chapter artist" aria-labelledby="artist-heading" tabIndex={-1}>
      <div className="artist-stage">
        <div className="sticky back" aria-hidden="true" />
        <div className="sticky">
          {/* both halves of the name stand in front of the portrait */}
          <p className="artist-name first t-display" aria-hidden="true" lang="tr">
            {first}
          </p>
          {last && (
            <p className="artist-name last t-display" aria-hidden="true" lang="tr">
              {last}
            </p>
          )}
          <div className="artist-caption">
            <h2 id="artist-heading" className="t-chapter">
              <span className="num">03</span>
              <span className="name">The artist</span>
            </h2>
            <p className="sr-only">{artist.name}</p>
            {years && <p className="years">{years}</p>}
          </div>
          <ul className="artist-roles" aria-label="Roles">
            {artist.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          {artist.image ? (
            <p className="artist-wall-label">{artist.imageCredit ?? artist.name}</p>
          ) : (
            <p className="artist-wall-label">
              The archive shows a portrait only when the photograph is licensed. This frame stays empty until then.
            </p>
          )}
          {artist.image && webgl === "failed" && (
            // without WebGL the same image hangs as ordinary HTML
            // eslint-disable-next-line @next/next/no-img-element
            <img className="fallback-art artist-fallback-img" src={artist.image} alt={`${artist.name}. ${artist.imageCredit ?? ""}`} />
          )}
        </div>
      </div>

      <div className="artist-bio layer-front">
        <div className="col">
          <h3 data-reveal>Biography</h3>
          {artist.biography.map((c, i) => (
            <p key={i} className="t-body" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <ClaimText claim={c} record={record} />
            </p>
          ))}
          {artist.significance && (
            <p className="significance" data-reveal>
              <ClaimText claim={artist.significance} record={record} />
            </p>
          )}
          <p data-reveal>
            <Link href={`/artist/${artist.slug}`} className="link-line t-label">
              More on {artist.name}
            </Link>
          </p>
        </div>
        <div className="col">
          {artist.albums?.length ? (
            <div data-reveal>
              <h3 style={{ marginBottom: "0.8rem" }}>Selected albums</h3>
              <ol className="album-list">
                {artist.albums.map((a) => (
                  <li key={a.title}>
                    <span className="y">{a.year}</span>
                    <span className="t">{a.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          {artist.collaborations?.length ? (
            <div data-reveal>
              <h3 style={{ marginBottom: "0.8rem" }}>{artist.albums?.length ? "Bands and collaborators" : "Members and bands"}</h3>
              <ul className="chips">
                {artist.collaborations.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      {record.timeline?.length ? (
        <div ref={railWrap} className="timeline timeline-track layer-front" aria-labelledby="timeline-heading">
          <div className="sticky">
            <div className="timeline-head">
              <h3 id="timeline-heading" className="t-label">
                A life in dates
              </h3>
              <span className="t-index" aria-hidden="true">
                {current}
              </span>
            </div>
            <ol ref={rail} className="timeline-rail">
              {record.timeline.map((t) => (
                <li key={`${t.year}-${t.title}`} data-year={t.year} data-current={t.year === record.song.year ? "true" : undefined}>
                  <span className="y">{t.year}</span>
                  <span className="t">{t.title}</span>
                  {t.detail && (
                    <span className="d">
                      {t.detail}
                      <Cite ids={t.sourceIds} record={record} />
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <div className="timeline-progress" aria-hidden="true">
              <i ref={progress} />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
