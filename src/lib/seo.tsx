import type { RecordEntry } from "@/data/types";
import type { Meta } from "@/lib/useMeta";
import { SITE, displayYear } from "@/data";

export function isoDuration(d?: string) {
  if (!d) return undefined;
  const [m, s] = d.split(":").map(Number);
  if (Number.isNaN(m) || Number.isNaN(s)) return undefined;
  return `PT${m}M${s}S`;
}

export function recordMetadata(record: RecordEntry, canonical: string): Meta {
  const title = `${record.song.title}, ${record.artist.name} (${displayYear(record)})`;
  const description = `${record.story.statement} ${record.story.intro.text}`.slice(0, 200);
  return { title, description, canonical };
}

export function recordJsonLd(record: RecordEntry) {
  const isGroup = record.artist.roles.includes("Band");
  return {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: record.song.title,
    url: `${SITE.url}/record/${record.slug}`,
    byArtist: {
      "@type": isGroup ? "MusicGroup" : "Person",
      name: record.artist.name,
      url: `${SITE.url}/artist/${record.artist.slug}`,
    },
    datePublished: record.song.year ? String(record.song.year) : undefined,
    genre: record.song.genre,
    duration: isoDuration(record.song.duration),
    inAlbum: record.song.album ? { "@type": "MusicAlbum", name: record.song.album } : undefined,
    recordingOf: {
      "@type": "MusicComposition",
      name: record.song.title,
      composer: record.song.composers?.map((name) => ({ "@type": "Person", name })),
      lyricist: record.song.lyricists?.map((name) => ({ "@type": "Person", name })),
    },
    citation: record.sources.map((s) => s.url),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
