import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const gencebay: RecordEntry = {
  id: "rec-006",
  slug: "orhan-gencebay-bir-teselli-ver",
  catalogue: "005",
  song: {
    title: "Bir Teselli Ver",
    year: 1971,
    genre: ["Arabesk", "Turkish Folk"],
    album: "Bir Teselli Ver / Yorgun Gözler",
    composers: ["Orhan Gencebay"],
    lyricists: ["Orhan Gencebay"],
    label: "İstanbul Plak",
    format: "7\" single, 45 rpm, İstanbul Plak 9175",
    release: {
      text: "Released in 1971 on İstanbul Plak, catalogue 9175, with Yorgun Gözler on the B-side. Gencebay wrote both songs.",
      sourceIds: ["wiki-en-gencebay-disco", "peraplak-teselli"],
    },
    lyricsNote: "Words and music by Orhan Gencebay. The text is not reproduced here until a lyrics licence is in place.",
  },
  media: { format: "single45", description: "7\" single, 45 rpm" },
  artist: {
    slug: "orhan-gencebay",
    name: "Orhan Gencebay",
    nameSplit: ["Orhan", "Gencebay"],
    image: "/images/artists/orhan-gencebay.jpg",
    imageCredit: "Cover of an İstanbul Plak release",
    birth: "1944-08-04",
    roles: ["Bağlama virtuoso", "Composer", "Singer", "Actor"],
    biography: [
      {
        text: "Born in Tekkeköy, Samsun, in 1944. He passed the Turkish Radio auditions twice, at 20 and 22, and became a resident bağlama player there.",
        sourceIds: ["wiki-en-gencebay"],
      },
      {
        text: "Besides the bağlama he plays tambur, violin, oud, ney, piano and guitar. His music draws on Turkish folk, Ottoman classical and Western classical music, jazz and rock.",
        sourceIds: ["wiki-en-gencebay"],
      },
      {
        text: "In 1972 he founded Kervan Plak, which went on to record Erkin Koray and Ajda Pekkan among others.",
        sourceIds: ["wiki-en-gencebay"],
      },
    ],
    collaborations: ["Kervan Plak", "İstanbul Plak"],
    significance: {
      text: "He is counted among the founders of what came to be called arabesk, a label he himself rejects as too narrow for his music.",
      sourceIds: ["wiki-en-gencebay"],
    },
  },
  world: {
    accent: "#8A5A1C",
    paper: "#EDE1C8",
    key: "#FFE0B0",
    rim: "#C8872E",
    haze: 0.04,
    voice: "grotesk",
    mood: "Orchestral and analog: tungsten key, amber rim, the air of a recording room.",
  },
  visuals: {},
  audio: { src: "/audio/orhan-gencebay/bir-teselli-ver.mp3", start: 55.5, end: 272 },
  story: {
    statement: "The record that brought a bağlama player to the whole country.",
    intro: {
      text: "Bir Teselli Ver came out in 1971 on a 45 from İstanbul Plak, catalogue 9175, with Yorgun Gözler on the other side.",
      sourceIds: ["wiki-en-gencebay-disco"],
    },
    paragraphs: [
      { text: "The same year it became a film, Gencebay's first appearance on screen.", sourceIds: ["wiki-en-gencebay"] },
      {
        text: "Also in 1971 İstanbul Plak issued his first LP, simply titled Orhan Gencebay, catalogue LP 1.",
        sourceIds: ["wiki-en-gencebay-disco"],
      },
    ],
    quotes: [
      {
        text: "Arabesk deyimi beni tanımlamaya yetmez. (The word arabesk is not enough to describe me.)",
        source: "Orhan Gencebay, as quoted by Wikipedia",
        sourceIds: ["wiki-en-gencebay"],
      },
    ],
    moment: { year: 1971, title: "İstanbul Plak 9175", detail: "The single, the film and the first LP in one year", sourceIds: ["wiki-en-gencebay-disco"] },
  },
  timeline: [
    { year: 1944, title: "Born in Tekkeköy", sourceIds: ["wiki-en-gencebay"] },
    { year: 1966, title: "National Bağlama Contest", sourceIds: ["wiki-en-gencebay"] },
    { year: 1968, title: "First single", sourceIds: ["wiki-en-gencebay"] },
    { year: 1971, title: "Bir Teselli Ver", detail: "Single, film and first LP", sourceIds: ["wiki-en-gencebay-disco"] },
    { year: 1972, title: "Kervan Plak", detail: "Founds his own label", sourceIds: ["wiki-en-gencebay"] },
    { year: 1998, title: "State Artist", sourceIds: ["wiki-en-gencebay"] },
  ],
  statistics: [
    { value: 36, label: "Films as an actor", sourceIds: ["wiki-en-gencebay"] },
    { value: 90, label: "Films scored", context: "Nearly ninety", sourceIds: ["wiki-en-gencebay"] },
    { value: 1000, label: "Works written", context: "Approximately", sourceIds: ["wiki-en-gencebay"] },
  ],
  awards: [{ year: 1998, title: "State Artist", institution: "Republic of Türkiye", sourceIds: ["wiki-en-gencebay"] }],
  era: {
    year: 1971,
    city: "Istanbul",
    headline: "A saz in front of an orchestra.",
    facets: {
      music: {
        text: "Folk instruments, Ottoman classical modes and Western strings met in one arrangement, with the bağlama out in front.",
        sourceIds: ["wiki-en-gencebay"],
      },
      cinema: { text: "Songs and films travelled together: the single's title became a film the same year.", sourceIds: ["wiki-en-gencebay"] },
      recording: {
        text: "His first LP was the first entry in İstanbul Plak's LP catalogue. A year later he started a label of his own.",
        sourceIds: ["wiki-en-gencebay-disco", "wiki-en-gencebay"],
      },
      listening: { text: "The song reached listeners first as a seven-inch 45.", sourceIds: ["wiki-en-gencebay-disco"] },
    },
    objects: [
      { kind: "baglama", label: "Bağlama", position: [-3.1, 0, 2.2], rotationY: 0.35, revealAt: 0.2, essential: true },
      { kind: "filmposter", label: "Film poster", position: [4.8, 0, -2.3], rotationY: -0.5, revealAt: 0.4, essential: true },
      { kind: "reel", label: "Reel-to-reel recorder", position: [-4.4, 0, -1.4], rotationY: 0.45, revealAt: 0.55 },
      { kind: "microphone", label: "Studio microphone", position: [3.3, 0, 2.2], rotationY: -0.3, revealAt: 0.7 },
      { kind: "singles", label: "45s in paper sleeves", position: [0.8, 0, 3.3], rotationY: 0.2, revealAt: 0.88 },
    ],
  },
  sources: pickSources(["wiki-en-gencebay-disco", "wiki-en-gencebay", "peraplak-teselli"]),
  relatedRecords: ["ferdi-tayfur-cesme", "muslum-gurses-itirazim-var", "erkin-koray-cemalim"],
  discovery: { decade: "1970s", moods: ["Longing"] },
};
