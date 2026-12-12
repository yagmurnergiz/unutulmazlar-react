import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const muren: RecordEntry = {
  id: "rec-009",
  slug: "zeki-muren-elbet-bir-gun-bulusacagiz",
  catalogue: "009",
  song: {
    title: "Elbet Bir Gün Buluşacağız",
    year: 1973,
    genre: ["Turkish Classical Music"],
    composers: ["Mustafa Seyran"],
    lyricists: ["Mustafa Seyran"],
    label: "Saner Plak",
    format: "7\" single, 45 rpm",
    release: {
      text: "The earliest issue found in this research is a 1973 Saner Plak 45 with Zambaklar Açarken on the B-side. Earlier recordings may exist.",
      sourceIds: ["peraplak-elbet"],
      draft: true,
    },
    lyricsNote: "Words and music by Mustafa Seyran. The text is not reproduced here until a lyrics licence is in place.",
  },
  media: {
    format: "single45",
    description: "7\" single, 45 rpm",
    note: { text: "The 45 is the earliest issue documented so far; the first recording may predate it.", sourceIds: ["peraplak-elbet"], draft: true },
  },
  artist: {
    slug: "zeki-muren",
    name: "Zeki Müren",
    nameSplit: ["Zeki", "Müren"],
    image: "/images/artists/zeki-muren.jpg",
    imageCredit: "Sleeve of a Grafson single",
    birth: "1931-01-02",
    death: "1996-09-24",
    roles: ["Singer", "Composer", "Actor"],
    biography: [
      {
        text: "Born in Bursa in 1931. He first sang on Istanbul Radio on 1 January 1951, and his first record, Muhabbet Kuşu, came out the same year.",
        sourceIds: ["wiki-en-muren"],
      },
      {
        text: "His first concert was in May 1955, the year Manolyam brought his first gold record. For eleven years he sang at the Maksim gazino with Behiye Aksoy.",
        sourceIds: ["wiki-en-muren"],
      },
      {
        text: "He made nineteen films between 1953 and 1971, and in 1976 became the first Turkish artist to perform at the Royal Albert Hall.",
        sourceIds: ["wiki-en-muren"],
      },
    ],
    collaborations: ["Behiye Aksoy", "Mustafa Seyran"],
    significance: {
      text: "Called the Sun of Art. Since 2012 his birthday has been Turkish Art Music Day.",
      sourceIds: ["wiki-en-muren"],
    },
  },
  world: {
    accent: "#8E1F2F",
    paper: "#F0E4CC",
    key: "#FFF1DC",
    rim: "#D4A64A",
    haze: 0.055,
    beam: true,
    voice: "serif",
    mood: "Theatrical: crimson and gold, a stage light, a gazino evening.",
  },
  visuals: {},
  audio: { src: "/audio/zeki-muren/elbet-bir-gun-bulusacagiz.mp3", start: 107, end: 305 },
  story: {
    statement: "A promise, in Muhayyer Kürdî.",
    intro: {
      text: "Elbet Bir Gün Buluşacağız was written, words and music, by Mustafa Seyran. Zeki Müren was the first to sing it.",
      sourceIds: ["wiki-tr-elbet"],
    },
    paragraphs: [
      { text: "It is in the makam Muhayyer Kürdî, set to the Semâî usul.", sourceIds: ["wiki-tr-elbet"] },
      { text: "Behiye Aksoy, Muazzez Ersoy and Müzeyyen Senar later sang it too.", sourceIds: ["wiki-tr-elbet"] },
    ],
    moment: { year: 1951, title: "Istanbul Radio", detail: "1 January: his first broadcast", sourceIds: ["wiki-en-muren"] },
  },
  timeline: [
    { year: 1931, title: "Born in Bursa", sourceIds: ["wiki-en-muren"] },
    { year: 1951, title: "Istanbul Radio", detail: "And his first record, Muhabbet Kuşu", sourceIds: ["wiki-en-muren"] },
    { year: 1955, title: "Manolyam", detail: "First gold record, first concert", sourceIds: ["wiki-en-muren"] },
    { year: 1976, title: "Royal Albert Hall", detail: "The first Turkish artist there", sourceIds: ["wiki-en-muren"] },
    { year: 1991, title: "State Artist", sourceIds: ["wiki-en-muren"] },
    { year: 1996, title: "Dies in İzmir", detail: "24 September", sourceIds: ["wiki-en-muren"] },
    { year: 2000, title: "Museum in Bodrum", detail: "His house opens to visitors", sourceIds: ["wiki-en-muren"] },
  ],
  statistics: [
    { value: 600, label: "Records and cassettes", context: "Approximately", sourceIds: ["wiki-en-muren"] },
    { value: 19, label: "Films", context: "1953 to 1971", sourceIds: ["wiki-en-muren"] },
    { value: 11, label: "Years at the Maksim gazino", sourceIds: ["wiki-en-muren"] },
  ],
  awards: [{ year: 1991, title: "State Artist", institution: "Republic of Türkiye", sourceIds: ["wiki-en-muren"] }],
  era: {
    year: 1973,
    city: "Istanbul",
    headline: "The gazino, the radio, the stage.",
    facets: {
      radio: { text: "His career began on the radio: Istanbul Radio, 1 January 1951.", sourceIds: ["wiki-en-muren"] },
      culture: { text: "Gazino evenings were where Turkish art music met its public. He sang at the Maksim for eleven years.", sourceIds: ["wiki-en-muren"] },
      cinema: { text: "Between 1953 and 1971 he appeared in nineteen films.", sourceIds: ["wiki-en-muren"] },
      world: { text: "In 1976 he became the first Turkish artist to sing at the Royal Albert Hall in London.", sourceIds: ["wiki-en-muren"] },
    },
    objects: [
      { kind: "spotlight", label: "Stage spotlight", position: [-4.4, 0, -1.8], rotationY: 0.6, revealAt: 0.2, essential: true },
      { kind: "microphone", label: "Stage microphone", position: [3.3, 0, -1.0], rotationY: -0.3, revealAt: 0.35, essential: true },
      { kind: "radio", label: "Valve radio", position: [-3.3, 0, 2.3], rotationY: 0.35, revealAt: 0.55 },
      { kind: "poster", label: "Gazino bill", position: [4.9, 0, -2.6], rotationY: -0.55, revealAt: 0.72 },
      { kind: "crt", label: "Television set", position: [3.6, 0, 2.4], rotationY: -0.45, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["wiki-tr-elbet", "wiki-en-muren", "peraplak-elbet"]),
  relatedRecords: ["seyyan-hanim-hasret", "muslum-gurses-itirazim-var", "neset-ertas-neredesin-sen"],
  discovery: { decade: "1970s", moods: ["Elegant", "Longing"] },
};
