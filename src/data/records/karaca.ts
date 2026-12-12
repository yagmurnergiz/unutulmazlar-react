import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const karaca: RecordEntry = {
  id: "rec-002",
  slug: "cem-karaca-tamirci-ciragi",
  catalogue: "002",
  song: {
    title: "Tamirci Çırağı",
    year: 1975,
    genre: ["Anadolu Rock", "Protest Song"],
    album: "Tamirci Çırağı / Nerdesin",
    format: "7\" single, 45 rpm",
    release: {
      text: "Released in 1975 as a 45 rpm single by Cem Karaca and Dervişan, with Nerdesin on the B-side.",
      sourceIds: ["discogs-tamirci"],
    },
    lyricsNote: "The lyrics are not reproduced here until a lyrics licence is in place.",
  },
  media: { format: "single45", description: "7\" single, 45 rpm" },
  artist: {
    slug: "cem-karaca",
    name: "Cem Karaca",
    nameSplit: ["Cem", "Karaca"],
    image: "/images/artists/cem-karaca.jpg",
    imageCredit: "Sleeve of a Yavuz Plak single",
    birth: "1945-04-05",
    death: "2004-02-08",
    roles: ["Singer", "Songwriter", "Composer"],
    biography: [
      {
        text: "Born in Bakırköy in 1945. Between 1967 and 1978 he fronted, one after another, Apaşlar, Kardaşlar, Moğollar, Dervişan and Edirdahan.",
        sourceIds: ["wiki-en-karaca"],
      },
      {
        text: "He left for Cologne in early 1979. After the 1980 coup his Turkish citizenship was revoked and a warrant was issued for his arrest.",
        sourceIds: ["wiki-en-karaca"],
      },
      { text: "An amnesty in 1987 brought him home, with a new album released that September.", sourceIds: ["wiki-en-karaca"] },
    ],
    collaborations: ["Apaşlar", "Kardaşlar", "Moğollar", "Dervişan", "Edirdahan"],
    significance: {
      text: "His songs about working lives and injustice made him one of the defining voices of Turkish protest song.",
      sourceIds: ["wiki-en-karaca"],
    },
  },
  world: {
    accent: "#A8621F",
    paper: "#EDE3CF",
    key: "#FFD9A8",
    rim: "#D9822B",
    haze: 0.045,
    voice: "grotesk",
    mood: "Urban and industrial: sodium-warm key, amber rim, workshop air.",
  },
  visuals: {},
  audio: { src: "/audio/cem-karaca/tamirci-ciragi.mp3", start: 91, end: 294.5 },
  story: {
    statement: "A song about an apprentice.",
    intro: {
      text: "Tamirci Çırağı came out in 1975 on a 45 rpm single credited to Cem Karaca and Dervişan, the band he formed after leaving Moğollar in 1974.",
      sourceIds: ["discogs-tamirci", "wiki-en-karaca"],
    },
    paragraphs: [
      { text: "Nerdesin was on the B-side.", sourceIds: ["discogs-tamirci"] },
      {
        text: "Karaca is reported to have said the song came from Orhan Gencebay's 'gariban' literature, songs about the poor and their unhappy loves.",
        sourceIds: ["wannart-tamirci"],
        draft: true,
      },
    ],
    moment: { year: 1974, title: "Dervişan", detail: "Karaca leaves Moğollar and forms his own band", sourceIds: ["wiki-en-karaca"] },
  },
  timeline: [
    { year: 1945, title: "Born in Bakırköy", sourceIds: ["wiki-en-karaca"] },
    { year: 1967, title: "Apaşlar", detail: "Emrah", sourceIds: ["wiki-en-karaca"] },
    { year: 1968, title: "Resimdeki Gözyaşları", sourceIds: ["wiki-en-karaca"] },
    { year: 1972, title: "Moğollar", sourceIds: ["wiki-en-karaca"] },
    { year: 1974, title: "Dervişan", detail: "Namus Belası", sourceIds: ["wiki-en-karaca"] },
    { year: 1975, title: "Tamirci Çırağı", sourceIds: ["discogs-tamirci"] },
    { year: 1979, title: "Cologne", detail: "Leaves for West Germany", sourceIds: ["wiki-en-karaca"] },
    { year: 1987, title: "Amnesty", detail: "Returns with a new album", sourceIds: ["wiki-en-karaca"] },
    { year: 2004, title: "Dies in Istanbul", detail: "8 February", sourceIds: ["wiki-en-karaca"] },
  ],
  statistics: [
    { value: 8, label: "Years in exile", context: "1979 to the 1987 amnesty", sourceIds: ["wiki-en-karaca"] },
    { value: 5, label: "Bands fronted", context: "1967 to 1978", sourceIds: ["wiki-en-karaca"] },
  ],
  awards: [],
  era: {
    year: 1975,
    city: "Istanbul",
    headline: "Songs from the workshop floor.",
    facets: {
      music: {
        text: "Anatolian rock was turning political. Karaca's records from this period are catalogued as protest songs as much as rock.",
        sourceIds: ["wiki-en-karaca"],
      },
      culture: {
        text: "Within four years of this single Karaca had left the country. After 1980 the state stripped his citizenship.",
        sourceIds: ["wiki-en-karaca"],
      },
      listening: { text: "The song reached people as a seven-inch 45: one song per side, bought one at a time.", sourceIds: ["discogs-tamirci"] },
    },
    objects: [
      { kind: "radio", label: "Valve radio", position: [-4.4, 0, -1.6], rotationY: 0.45, revealAt: 0.2, essential: true },
      { kind: "singles", label: "Stack of 45s", position: [3.6, 0, 1.9], rotationY: -0.3, revealAt: 0.4, essential: true },
      { kind: "telephone", label: "Rotary telephone", position: [-3.2, 0, 2.3], rotationY: 0.4, revealAt: 0.6 },
      { kind: "newspaper", label: "Evening paper", position: [0.6, 0, 3.4], rotationY: -0.12, revealAt: 0.75 },
      { kind: "poster", label: "Concert bill", position: [4.8, 0, -2.4], rotationY: -0.5, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["discogs-tamirci", "wiki-en-karaca", "wannart-tamirci"]),
  relatedRecords: ["erkin-koray-cemalim", "selda-bagcan-ince-ince-bir-kar-yagar", "baris-manco-gulpembe"],
  discovery: { decade: "1970s", moods: ["Defiant"] },
};
