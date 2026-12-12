/**
 * UNUTULMAZLAR content model.
 *
 * Every factual statement should be traceable to a Source via `sourceIds`.
 * Anything that has not been verified is either omitted or carries
 * `draft: true`, and the UI marks it as such. Never fill gaps with invention.
 */

export interface Source {
  id: string;
  title: string;
  url: string;
  publisher: string;
  accessedAt?: string;
  note?: string;
}

/** A piece of editorial text that may cite sources or be flagged as unverified. */
export interface Claim {
  text: string;
  sourceIds?: string[];
  /** true when the statement still needs editorial source review */
  draft?: boolean;
}

export interface Quote {
  text: string;
  source: string;
  sourceIds?: string[];
}

export interface TimelineEntry {
  year: number;
  title: string;
  detail?: string;
  sourceIds?: string[];
}

export interface Statistic {
  value: number;
  suffix?: string;
  label: string;
  context?: string;
  sourceIds: string[];
  sourceDate?: string;
}

export interface Award {
  year: number;
  title: string;
  institution: string;
  description?: string;
  sourceIds: string[];
}

export type EraObjectKind =
  | "radio"
  | "radio1930"
  | "crt"
  | "cassette"
  | "telephone"
  | "telephone1930"
  | "newspaper"
  | "reel"
  | "microphone"
  | "microphone1930"
  | "singles"
  | "poster"
  | "filmposter"
  | "headphones"
  | "baglama"
  | "spotlight"
  | "sheetmusic";

export interface EraObject {
  kind: EraObjectKind;
  /** Short museum label */
  label: string;
  /** Scene placement relative to the playback device (1 unit ~ 10 cm) */
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  /** 0..1 fraction of the era chapter at which the object is fully lit */
  revealAt: number;
  /** When false, the object is skipped on low-tier devices */
  essential?: boolean;
}

export type EraFacet = "music" | "culture" | "technology" | "design" | "listening" | "recording" | "radio" | "cinema" | "world";

export interface Era {
  year: number;
  /** when the year is a period rather than a date, e.g. "early 1930s" */
  yearLabel?: string;
  city?: string;
  headline: string;
  facets: Partial<Record<EraFacet, Claim>>;
  objects: EraObject[];
}

/**
 * The physical medium the song first reached listeners on. It decides the
 * object in the selector and the machine that plays it.
 */
export type MediaFormat = "shellac78" | "single45" | "lp" | "cassette" | "cd";

export interface Media {
  format: MediaFormat;
  /** how the format is described in the record label, e.g. `7" single, 45 rpm` */
  description: string;
  /** set when the original format could not be verified and a period-typical object stands in */
  note?: Claim;
}

/** Art direction for one record's world. One design system, different light. */
export interface World {
  /** accent used for type accents, label, rim light */
  accent: string;
  /** label paper tone */
  paper: string;
  /** key light colour, as a colour temperature would read */
  key: string;
  /** rim light colour */
  rim: string;
  /** exponential fog density: how thick the air is (stage haze vs. clear studio) */
  haze: number;
  /** a visible beam of light from above, for stage worlds */
  beam?: boolean;
  /** display typography voice */
  voice: "grotesk" | "serif";
  /** one line of art direction, for editors */
  mood: string;
}

export interface PlaceholderScore {
  root: number;
  bpm: number;
  mode: "minor" | "dorian" | "phrygian" | "major";
}

export interface RecordEntry {
  id: string;
  slug: string;
  /** Archive catalogue number, e.g. "001" */
  catalogue: string;
  song: {
    title: string;
    /** first release year; absent when it could not be verified */
    year?: number;
    /** shown instead of a year when sources only support a period, e.g. "Early 1930s" */
    period?: string;
    genre: string[];
    duration?: string;
    album?: string;
    composers?: string[];
    lyricists?: string[];
    label?: string;
    format?: string;
    release?: Claim;
    lyricsNote?: string;
  };
  media: Media;
  artist: {
    slug: string;
    name: string;
    /** For the split typography: [behind, front] */
    nameSplit: [string, string];
    birth?: string;
    death?: string;
    roles: string[];
    biography: Claim[];
    albums?: { title: string; year: number }[];
    collaborations?: string[];
    significance?: Claim;
    image?: string;
    imageCredit?: string;
    portraitDepthMap?: string;
  };
  world: World;
  visuals: {
    /** optional licensed cover image; otherwise a typographic archive sleeve is drawn */
    cover?: string;
    model?: { media?: string; sleeve?: string };
  };
  audio: {
    /** Where the recording lives, under /public. Listed in /audio-manifest.json when present. */
    src: string;
    /**
     * Where the needle lands, in seconds into the file. Non-destructive: the whole
     * recording stays in the archive; this only chooses the moment the visitor meets it.
     */
    start?: number;
    /** End of the region that loops while the visitor explores (defaults to the end of the file). */
    end?: number;
    crackle?: string;
    /** Synthesised stand-in, only for records whose recording has not been supplied. */
    placeholder?: PlaceholderScore;
  };
  story: {
    statement: string;
    intro: Claim;
    paragraphs: Claim[];
    quotes?: Quote[];
    moment?: TimelineEntry;
  };
  timeline?: TimelineEntry[];
  statistics?: Statistic[];
  awards?: Award[];
  era: Era;
  sources: Source[];
  relatedRecords?: string[];
  discovery: {
    decade: string;
    moods?: string[];
  };
}
