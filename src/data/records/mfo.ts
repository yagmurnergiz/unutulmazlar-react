import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const mfo: RecordEntry = {
  id: "rec-004",
  slug: "mfo-ele-gune-karsi",
  catalogue: "008",
  song: {
    title: "Ele Güne Karşı",
    year: 1984,
    genre: ["Turkish Pop", "Turkish Rock"],
    album: "Ele Güne Karşı Yapayalnız",
    label: "Balet Plak",
    format: "LP",
    release: {
      text: "From MFÖ's 1984 debut LP Ele Güne Karşı Yapayalnız, released by Balet Plak.",
      sourceIds: ["wiki-en-mfo", "wiki-tr-mfo"],
    },
    lyricsNote: "The lyrics are not reproduced here until a lyrics licence is in place.",
  },
  media: { format: "lp", description: "12\" LP, 33⅓ rpm" },
  artist: {
    slug: "mfo",
    name: "MFÖ",
    nameSplit: ["MFÖ", ""],
    image: "/images/artists/mfo.jpg",
    imageCredit: "Cover of Ele Güne Karşı Yapayalnız",
    roles: ["Band", "Songwriters", "Eurovision entrants"],
    biography: [
      {
        text: "Mazhar Alanson, Fuat Güner and Özkan Uğur. The three had played together since the early 1970s; as MFÖ they were active from 1980 to 2023.",
        sourceIds: ["wiki-en-mfo"],
      },
      {
        text: "They moved between Sufi music, Anatolian rock, funk rock and pop, and between humorous social commentary and spiritual songs.",
        sourceIds: ["wiki-en-mfo"],
      },
      { text: "Özkan Uğur died on 8 July 2023 and the group ended that year.", sourceIds: ["wiki-en-mfo", "wiki-tr-mfo"] },
    ],
    collaborations: ["Mazhar Alanson", "Fuat Güner", "Özkan Uğur"],
    significance: { text: "Many Turkish musicians have covered their songs.", sourceIds: ["wiki-en-mfo"] },
  },
  world: {
    accent: "#2E5E5B",
    paper: "#E8E1D2",
    key: "#EEF2EC",
    rim: "#4F9A93",
    haze: 0.02,
    voice: "grotesk",
    mood: "Bright mid-eighties pop: a clean key, a teal rim, little haze.",
  },
  visuals: {},
  audio: { src: "/audio/mfo/ele-gune-karsi.mp3", start: 83, end: 186 },
  story: {
    statement: "Three first names, one debut.",
    intro: {
      text: "Ele Güne Karşı gave its name to MFÖ's first LP, Ele Güne Karşı Yapayalnız, released in 1984.",
      sourceIds: ["wiki-en-mfo", "wiki-tr-mfo"],
    },
    paragraphs: [
      {
        text: "The album was a hit. Güllerin İçinden, Bu Sabah Yağmur Var İstanbul'da and Yalnızlık Ömür Boyu are on it too.",
        sourceIds: ["wiki-en-mfo", "wiki-tr-mfo"],
      },
      { text: "The next year the trio represented Turkey at Eurovision in Gothenburg.", sourceIds: ["wiki-en-mfo"] },
    ],
    moment: { year: 1984, title: "Debut LP", detail: "Balet Plak", sourceIds: ["wiki-en-mfo"] },
  },
  timeline: [
    { year: 1980, title: "MFÖ", detail: "The trio's name", sourceIds: ["wiki-tr-mfo"] },
    { year: 1984, title: "Ele Güne Karşı Yapayalnız", sourceIds: ["wiki-en-mfo"] },
    { year: 1985, title: "Eurovision, Gothenburg", detail: "Diday Diday Day, 14th", sourceIds: ["wiki-tr-mfo"] },
    { year: 1988, title: "Eurovision, Dublin", detail: "Sufi, 15th", sourceIds: ["wiki-tr-mfo"] },
    { year: 1995, title: "Sakın Gelme", sourceIds: ["wiki-tr-mfo"] },
    { year: 2023, title: "Özkan Uğur dies", detail: "The band ends", sourceIds: ["wiki-en-mfo"] },
  ],
  statistics: [
    { value: 2, label: "Eurovision entries", context: "1985 and 1988", sourceIds: ["wiki-en-mfo"] },
    { value: 43, label: "Years active as MFÖ", context: "1980 to 2023", sourceIds: ["wiki-en-mfo"] },
  ],
  awards: [],
  era: {
    year: 1984,
    city: "Istanbul",
    headline: "Pop starts to laugh.",
    facets: {
      music: { text: "MFÖ mixed Sufi music, Anatolian rock, funk rock and pop on the same record.", sourceIds: ["wiki-en-mfo"] },
      culture: { text: "Their songs had room for jokes about society and for spiritual themes.", sourceIds: ["wiki-en-mfo"] },
      world: {
        text: "In 1985 they sang for Turkey at Eurovision in Sweden. In 1988 they went to Dublin with Sufi.",
        sourceIds: ["wiki-en-mfo", "wiki-tr-mfo"],
      },
    },
    objects: [
      { kind: "cassette", label: "Cassette deck", position: [-4.4, 0, -1.3], rotationY: 0.45, revealAt: 0.2, essential: true },
      { kind: "crt", label: "Television set", position: [4.6, 0, -2.0], rotationY: -0.5, revealAt: 0.4, essential: true },
      { kind: "headphones", label: "Headphones", position: [-2.9, 0, 2.5], rotationY: 0.3, revealAt: 0.6 },
      { kind: "telephone", label: "Push-button telephone", position: [3.3, 0, 2.3], rotationY: -0.4, revealAt: 0.75 },
      { kind: "newspaper", label: "Weekly magazine", position: [0.7, 0, 3.4], rotationY: 0.2, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["wiki-en-mfo", "wiki-tr-mfo"]),
  relatedRecords: ["baris-manco-gulpembe", "muslum-gurses-itirazim-var", "zeki-muren-elbet-bir-gun-bulusacagiz"],
  discovery: { decade: "1980s", moods: ["Wry"] },
};
