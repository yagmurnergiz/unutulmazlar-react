import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const tayfur: RecordEntry = {
  id: "rec-007",
  slug: "ferdi-tayfur-cesme",
  catalogue: "006",
  song: {
    title: "Çeşme",
    year: 1975,
    genre: ["Arabesk"],
    album: "Çeşme / Muhtaç Etme Beni",
    composers: ["Ferdi Tayfur"],
    lyricists: ["Ferdi Tayfur"],
    label: "Elenor Plak",
    format: "7\" single, 45 rpm",
    release: {
      text: "Released on 24 December 1975 by Elenor Plak, with Muhtaç Etme Beni on the B-side. Sources differ: one dates it to 1976 on Uzelli Müzik.",
      sourceIds: ["wiki-tr-cesme", "wiki-en-tayfur"],
    },
    lyricsNote: "Words and music by Ferdi Tayfur. The text is not reproduced here until a lyrics licence is in place.",
  },
  media: { format: "single45", description: "7\" single, 45 rpm" },
  artist: {
    slug: "ferdi-tayfur",
    name: "Ferdi Tayfur",
    nameSplit: ["Ferdi", "Tayfur"],
    image: "/images/artists/ferdi-tayfur.jpg",
    imageCredit: "Sleeve of an Elenor Plak single",
    birth: "1945-11-15",
    death: "2025-01-02",
    roles: ["Singer", "Songwriter", "Actor", "Producer"],
    biography: [
      {
        text: "Born Ferdi Tayfur Turanbayburt in Yüreğir, Adana, in 1945. His first recordings, for Seda Plak in 1968, did not find an audience.",
        sourceIds: ["wiki-en-tayfur"],
      },
      { text: "He signed with Elenor Plak in 1975, and in 1982 founded his own label, Ferdifon.", sourceIds: ["wiki-en-tayfur"] },
      {
        text: "He released more than thirty albums and appeared in more than thirty films. He died in January 2025.",
        sourceIds: ["wiki-en-tayfur"],
      },
    ],
    collaborations: ["Elenor Plak", "Ferdifon", "Necla Nazır"],
    significance: { text: "Çeşme made him known across the country.", sourceIds: ["wiki-tr-cesme", "wiki-en-tayfur"] },
  },
  world: {
    accent: "#8F2A2A",
    paper: "#ECE2D2",
    key: "#D6DCF5",
    rim: "#C0392B",
    haze: 0.05,
    voice: "grotesk",
    mood: "Cinematic and urban: a cool night key, a red rim like a cinema sign.",
  },
  visuals: {},
  audio: { src: "/audio/ferdi-tayfur/cesme.mp3", start: 118.5, end: 299.5 },
  story: {
    statement: "The song that made his name.",
    intro: {
      text: "Çeşme came out on 24 December 1975, a 45 from Elenor Plak with Muhtaç Etme Beni on the other side. Ferdi Tayfur wrote the words and music of both.",
      sourceIds: ["wiki-tr-cesme"],
    },
    paragraphs: [
      { text: "The single brought him national recognition and a gold record.", sourceIds: ["wiki-tr-cesme"] },
      {
        text: "A film named after it was shot in 1976 and opened on 1 April 1977, with Tayfur starring opposite Necla Nazır.",
        sourceIds: ["wiki-tr-cesme", "wiki-en-tayfur"],
      },
    ],
    moment: { year: 1977, title: "Çeşme, the film", detail: "Opens on 1 April", sourceIds: ["wiki-tr-cesme"] },
  },
  timeline: [
    { year: 1945, title: "Born in Yüreğir, Adana", sourceIds: ["wiki-en-tayfur"] },
    { year: 1968, title: "Seda Plak", detail: "First recordings", sourceIds: ["wiki-en-tayfur"] },
    { year: 1975, title: "Çeşme", detail: "Elenor Plak, 24 December", sourceIds: ["wiki-tr-cesme"] },
    { year: 1977, title: "Çeşme, the film", sourceIds: ["wiki-tr-cesme"] },
    { year: 1982, title: "Ferdifon", detail: "Founds his own label", sourceIds: ["wiki-en-tayfur"] },
    { year: 1993, title: "Gülhane Park", detail: "A concert for about 200,000", sourceIds: ["wiki-en-tayfur"] },
    { year: 2025, title: "Dies in Antalya", detail: "2 January", sourceIds: ["wiki-en-tayfur"] },
  ],
  statistics: [
    { value: 12000000, label: "Tickets for the 1977 film", context: "As reported at the time", sourceIds: ["wiki-en-tayfur"] },
    { value: 200000, label: "At the 1993 Gülhane Park concert", sourceIds: ["wiki-en-tayfur"] },
    { value: 9, label: "Gold certifications", sourceIds: ["wiki-en-tayfur"] },
  ],
  awards: [],
  era: {
    year: 1975,
    headline: "A 45, then a film.",
    facets: {
      music: { text: "His records sit in arabesk and in fantazi, its lighter, more orchestral cousin.", sourceIds: ["wiki-en-tayfur"] },
      cinema: {
        text: "Hit songs became films: Çeşme was on screen sixteen months after the single, and he played the lead.",
        sourceIds: ["wiki-tr-cesme"],
      },
      listening: { text: "The song reached people on a seven-inch 45, bought for the A-side.", sourceIds: ["wiki-tr-cesme"] },
    },
    objects: [
      { kind: "filmposter", label: "Film poster", position: [-4.6, 0, -1.8], rotationY: 0.5, revealAt: 0.2, essential: true },
      { kind: "singles", label: "45s in paper sleeves", position: [3.6, 0, 2.0], rotationY: -0.3, revealAt: 0.4, essential: true },
      { kind: "radio", label: "Valve radio", position: [4.6, 0, -1.6], rotationY: -0.5, revealAt: 0.6 },
      { kind: "microphone", label: "Stage microphone", position: [-3.2, 0, 2.3], rotationY: 0.35, revealAt: 0.75 },
      { kind: "newspaper", label: "Film listings", position: [0.7, 0, 3.3], rotationY: 0.15, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["wiki-tr-cesme", "wiki-en-tayfur"]),
  relatedRecords: ["muslum-gurses-itirazim-var", "orhan-gencebay-bir-teselli-ver", "zeki-muren-elbet-bir-gun-bulusacagiz"],
  discovery: { decade: "1970s", moods: ["Longing"] },
};
