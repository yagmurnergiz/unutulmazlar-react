import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const koray: RecordEntry = {
  id: "rec-003",
  slug: "erkin-koray-cemalim",
  catalogue: "003",
  song: {
    title: "Cemalim",
    year: 1974,
    genre: ["Anadolu Rock", "Psychedelic Rock"],
    duration: "7:46",
    album: "Elektronik Türküler",
    composers: ["Refik Başaran"],
    label: "Doğan Plakçılık",
    format: "LP",
    release: {
      text: "Opens the 1974 LP Elektronik Türküler, Koray's first work recorded for the long-playing format.",
      sourceIds: ["wiki-en-elektronik"],
    },
    lyricsNote: "Written by Refik Başaran of Ürgüp. The text is not reproduced here until a lyrics licence is in place.",
  },
  media: { format: "lp", description: "12\" LP, 33⅓ rpm" },
  artist: {
    slug: "erkin-koray",
    name: "Erkin Koray",
    nameSplit: ["Erkin", "Koray"],
    image: "/images/artists/erkin-koray.jpg",
    imageCredit: "Cover of the album Erkin Koray 2, Doğan Plakçılık",
    birth: "1941-06-24",
    death: "2023-08-07",
    roles: ["Singer", "Guitarist", "Composer"],
    biography: [
      { text: "Born in Kadıköy in 1941 and playing rock in Istanbul from the late 1950s, one of the first in Turkey to do so.", sourceIds: ["wiki-en-koray"] },
      {
        text: "With Orhan Gencebay he is credited as co-inventor of the electric bağlama, the folk lute put through an amplifier.",
        sourceIds: ["wiki-en-koray"],
      },
      { text: "He died in Toronto in August 2023, aged 82.", sourceIds: ["wiki-en-koray"] },
    ],
    albums: [
      { title: "Erkin Koray", year: 1973 },
      { title: "Elektronik Türküler", year: 1974 },
      { title: "2", year: 1976 },
      { title: "Erkin Koray Tutkusu", year: 1977 },
      { title: "Benden Sana", year: 1982 },
      { title: "Ceylan", year: 1985 },
      { title: "Devlerin Nefesi", year: 1999 },
    ],
    collaborations: ["Ter", "Sedat Avcı", "Ahmet Güvenç"],
    significance: { text: "Elektronik Türküler is one of the Anatolian rock records best known outside Turkey.", sourceIds: ["wiki-en-elektronik"] },
  },
  world: {
    accent: "#4E2C66",
    paper: "#E4DCD0",
    key: "#DCD6F2",
    rim: "#8A4FD1",
    haze: 0.035,
    voice: "grotesk",
    mood: "Electric and psychedelic: a cool key, a violet rim, amplifier glow.",
  },
  visuals: {},
  audio: { src: "/audio/erkin-koray/cemalim.mp3", start: 130.5, end: 465.5 },
  story: {
    statement: "A song from Ürgüp, played through an amplifier.",
    intro: {
      text: "Cemalim was written by Refik Başaran of Ürgüp. On Elektronik Türküler Koray stretches it to 7 minutes 46 seconds.",
      sourceIds: ["wiki-en-elektronik"],
    },
    paragraphs: [
      {
        text: "Koray plays electric and acoustic guitar, bağlama, piano and keyboards on the album and sings. Sedat Avcı plays drums, and the bass is by Ahmet Güvenç, who went on to write the music for Barış Manço's Gülpembe.",
        sourceIds: ["wiki-en-elektronik", "wiki-tr-gulpembe"],
      },
      {
        text: "The album puts psychedelic and progressive rock around Turkish folk material, including a song with words by Nazım Hikmet and Ruhi Su.",
        sourceIds: ["wiki-en-elektronik"],
      },
    ],
    moment: { year: 1974, title: "Elektronik Türküler", detail: "Issued by Doğan Plakçılık", sourceIds: ["wiki-en-elektronik"] },
  },
  timeline: [
    { year: 1941, title: "Born in Kadıköy", sourceIds: ["wiki-en-koray"] },
    { year: 1967, title: "Anma Arkadaş", detail: "First single", sourceIds: ["wiki-en-koray"] },
    { year: 1973, title: "Erkin Koray", detail: "First solo album", sourceIds: ["wiki-en-koray"] },
    { year: 1974, title: "Elektronik Türküler", detail: "And the single Şaşkın", sourceIds: ["wiki-en-koray"] },
    { year: 1985, title: "Ceylan", sourceIds: ["wiki-en-koray"] },
    { year: 1999, title: "Devlerin Nefesi", detail: "Last studio album", sourceIds: ["wiki-en-koray"] },
    { year: 2023, title: "Dies in Toronto", detail: "7 August", sourceIds: ["wiki-en-koray"] },
  ],
  statistics: [{ value: 13, label: "Studio albums", context: "1973 to 1999", sourceIds: ["wiki-en-koray"] }],
  awards: [],
  era: {
    year: 1974,
    city: "Istanbul",
    headline: "Folk songs, amplified.",
    facets: {
      music: {
        text: "Folk tunes from Anatolia were being played through fuzz pedals and organ. Elektronik Türküler means 'electronic folk songs'.",
        sourceIds: ["wiki-en-elektronik"],
      },
      technology: {
        text: "Koray and Orhan Gencebay are credited with the electric bağlama, a traditional lute with an electric pickup.",
        sourceIds: ["wiki-en-koray"],
      },
      listening: {
        text: "Before this, Koray's music came out on 45s. Elektronik Türküler was his first recording made for the LP.",
        sourceIds: ["wiki-en-elektronik"],
      },
      world: { text: "Decades later labels in South Korea, Italy, Spain and Germany reissued the album.", sourceIds: ["wiki-en-elektronik"] },
    },
    objects: [
      { kind: "reel", label: "Reel-to-reel recorder", position: [-4.5, 0, -1.5], rotationY: 0.5, revealAt: 0.2, essential: true },
      { kind: "baglama", label: "Electric bağlama", position: [3.9, 0, -1.2], rotationY: -0.4, revealAt: 0.4, essential: true },
      { kind: "microphone", label: "Studio microphone", position: [-3.3, 0, 2.4], rotationY: 0.3, revealAt: 0.6 },
      { kind: "poster", label: "Concert bill", position: [4.9, 0, -3.0], rotationY: -0.6, revealAt: 0.75 },
      { kind: "singles", label: "Earlier 45s", position: [2.8, 0, 2.6], rotationY: -0.2, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["wiki-en-elektronik", "wiki-en-koray", "wiki-tr-gulpembe"]),
  relatedRecords: ["baris-manco-gulpembe", "orhan-gencebay-bir-teselli-ver", "selda-bagcan-ince-ince-bir-kar-yagar"],
  discovery: { decade: "1970s", moods: ["Hypnotic"] },
};
