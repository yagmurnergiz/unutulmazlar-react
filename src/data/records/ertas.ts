import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const ertas: RecordEntry = {
  id: "rec-010",
  slug: "neset-ertas-neredesin-sen",
  catalogue: "010",
  song: {
    title: "Neredesin Sen",
    genre: ["Turkish Folk"],
    composers: ["Neşet Ertaş"],
    lyricists: ["Neşet Ertaş"],
    release: {
      text: "The date and format of the first recording of Neredesin Sen have not been established in this research. Ertaş's first record came out in 1957.",
      sourceIds: ["wiki-en-ertas"],
      draft: true,
    },
    lyricsNote: "Words and music by Neşet Ertaş. The text is not reproduced here until a lyrics licence is in place.",
  },
  media: {
    format: "single45",
    description: "Original format not yet established",
    note: {
      text: "The first recording has not been dated, so a period-typical seven-inch disc stands in until it is.",
      draft: true,
    },
  },
  artist: {
    slug: "neset-ertas",
    name: "Neşet Ertaş",
    nameSplit: ["Neşet", "Ertaş"],
    image: "/images/artists/neset-ertas.jpg",
    imageCredit: "Cover of Bozkırın Tezenesi 1, Kalan Müzik",
    birth: "1938",
    death: "2012-09-25",
    roles: ["Âşık", "Bağlama virtuoso", "Singer", "Songwriter"],
    biography: [
      {
        text: "Born in 1938 in Çiçekdağı, Kırşehir, the son of the folk poet Muharrem Ertaş. He began the violin at five and the bağlama at six.",
        sourceIds: ["wiki-en-ertas"],
      },
      {
        text: "His first record came out in 1957, and he played on Turkish Radio's daytime programme Yurttan Sesler.",
        sourceIds: ["wiki-en-ertas"],
      },
      {
        text: "After a paralysis of his fingers in 1978 he moved to Germany in 1979, and returned to Turkey only after twenty-three years.",
        sourceIds: ["wiki-en-ertas"],
      },
    ],
    significance: {
      text: "He carried the Abdal and Turkmen tradition of central Anatolia into the recording era. Yaşar Kemal called him the Plectrum of the Steppe.",
      sourceIds: ["wiki-en-ertas"],
    },
  },
  world: {
    accent: "#8A6A3E",
    paper: "#EFE3CB",
    key: "#FBE9CF",
    rim: "#B98C54",
    haze: 0.018,
    voice: "grotesk",
    mood: "Warm and minimal: one instrument, one voice, a radio in the corner.",
  },
  visuals: {},
  audio: { src: "/audio/neset-ertas/neredesin-sen.mp3", start: 54.5, end: 233.5 },
  story: {
    statement: "A song addressed to someone gone.",
    intro: {
      text: "Neredesin Sen is credited to Neşet Ertaş, words and music.",
      sourceIds: ["turkudostlari-neredesin"],
    },
    paragraphs: [
      {
        text: "It is widely told that he wrote it as a boy for his mother, Döne, who died when he was young.",
        sourceIds: ["turkudostlari-neredesin", "wiki-en-ertas"],
        draft: true,
      },
    ],
    quotes: [
      {
        text: "I am already an artist of this state.",
        source: "Neşet Ertaş, declining the title of State Artist, as quoted by Wikipedia",
        sourceIds: ["wiki-en-ertas"],
      },
    ],
    moment: { year: 1957, title: "First record", sourceIds: ["wiki-en-ertas"] },
  },
  timeline: [
    { year: 1938, title: "Born in Çiçekdağı", sourceIds: ["wiki-en-ertas"] },
    { year: 1957, title: "First record", sourceIds: ["wiki-en-ertas"] },
    { year: 1978, title: "Paralysis of his fingers", sourceIds: ["wiki-en-ertas"] },
    { year: 1979, title: "Germany", detail: "Twenty-three years away", sourceIds: ["wiki-en-ertas"] },
    { year: 2006, title: "State Medal of Distinguished Service", sourceIds: ["wiki-en-ertas"] },
    { year: 2010, title: "Living Human Treasure", detail: "UNESCO", sourceIds: ["wiki-en-ertas"] },
    { year: 2012, title: "Dies in İzmir", detail: "25 September", sourceIds: ["wiki-en-ertas"] },
  ],
  statistics: [
    { value: 30, suffix: "+", label: "Albums", sourceIds: ["wiki-en-ertas"] },
    { value: 23, label: "Years in Germany", sourceIds: ["wiki-en-ertas"] },
  ],
  awards: [
    { year: 2006, title: "State Medal of Distinguished Service", institution: "Republic of Türkiye", sourceIds: ["wiki-en-ertas"] },
    { year: 2010, title: "Living Human Treasure", institution: "UNESCO", sourceIds: ["wiki-en-ertas"] },
    { year: 2011, title: "Honorary doctorate", institution: "Istanbul Technical University", sourceIds: ["wiki-en-ertas"] },
  ],
  era: {
    year: 1957,
    yearLabel: "From 1957",
    city: "Kırşehir",
    headline: "The steppe, on the radio.",
    facets: {
      music: {
        text: "He played in the Abdal and Turkmen tradition of the central Anatolian steppe, on bağlama and violin, as his father had.",
        sourceIds: ["wiki-en-ertas"],
      },
      radio: { text: "Turkish Radio's daytime programme Yurttan Sesler carried his playing.", sourceIds: ["wiki-en-ertas"] },
      recording: { text: "His first record came out in 1957. More than thirty albums followed.", sourceIds: ["wiki-en-ertas"] },
    },
    objects: [
      { kind: "baglama", label: "Bağlama", position: [-3.8, 0, -1.2], rotationY: 0.45, revealAt: 0.25, essential: true },
      { kind: "radio", label: "Valve radio", position: [4.2, 0, -1.6], rotationY: -0.5, revealAt: 0.5, essential: true },
      { kind: "microphone", label: "Radio microphone", position: [2.8, 0, 2.4], rotationY: -0.3, revealAt: 0.8 },
    ],
  },
  sources: pickSources(["wiki-en-ertas", "turkudostlari-neredesin"]),
  relatedRecords: ["selda-bagcan-ince-ince-bir-kar-yagar", "orhan-gencebay-bir-teselli-ver", "seyyan-hanim-hasret"],
  discovery: { decade: "1950s", moods: ["Longing", "Rooted"] },
};
