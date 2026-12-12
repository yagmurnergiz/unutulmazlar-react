import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const gurses: RecordEntry = {
  id: "rec-008",
  slug: "muslum-gurses-itirazim-var",
  catalogue: "007",
  song: {
    title: "İtirazım Var",
    year: 1981,
    genre: ["Arabesk"],
    duration: "6:22",
    album: "Mutlu Ol Yeter",
    composers: ["Rıfat Şanlıel"],
    lyricists: ["İlham Behlül Pektaş"],
    label: "Modern Plak",
    format: "LP",
    release: {
      text: "On the LP Mutlu Ol Yeter, released by Modern Plak on 23 December 1981 and produced by Orhan Akdeniz and Burhan Bayar. Cassette copies followed through Uzelli Müzik.",
      sourceIds: ["wiki-tr-mutlu"],
    },
    lyricsNote: "Words by İlham Behlül Pektaş. The text is not reproduced here until a lyrics licence is in place.",
  },
  media: { format: "lp", description: "12\" LP, 33⅓ rpm" },
  artist: {
    slug: "muslum-gurses",
    name: "Müslüm Gürses",
    nameSplit: ["Müslüm", "Gürses"],
    image: "/images/artists/muslum-gurses.jpg",
    imageCredit: "Cover of the LP Mutlu Ol Yeter",
    birth: "1953-05-07",
    death: "2013-03-03",
    roles: ["Singer", "Actor"],
    biography: [
      {
        text: "Born in Fıstıközü, Halfeti, in Şanlıurfa, in 1953. His first 45 came out in 1968 on Ömür Plak.",
        sourceIds: ["wiki-tr-gurses"],
      },
      {
        text: "In 1969 Sevda Yüklü Kervanlar, released by Palandöken Plak, sold around 300,000 copies.",
        sourceIds: ["wiki-tr-gurses"],
      },
      {
        text: "From İsyankar in 1979 he acted in some forty films. His 1986 album Küskünüm is counted among the best-selling albums in Turkey.",
        sourceIds: ["wiki-tr-gurses"],
      },
    ],
    albums: [
      { title: "Esrarlı Gözler", year: 1980 },
      { title: "Mutlu Ol Yeter", year: 1981 },
      { title: "Küskünüm", year: 1986 },
      { title: "Gitme", year: 1987 },
      { title: "Senden Vazgeçmem", year: 1994 },
    ],
    collaborations: ["Rıfat Şanlıel", "Burhan Bayar", "Orhan Akdeniz"],
    significance: {
      text: "Listeners called him Müslüm Baba and the father of arabesk. A museum in his name opened in Şanlıurfa in 2013, and the 2018 film of his life, Müslüm, became one of the highest-grossing Turkish films.",
      sourceIds: ["wiki-tr-gurses"],
    },
  },
  world: {
    accent: "#5E1B1B",
    paper: "#E7DCCB",
    key: "#F2E6D8",
    rim: "#8C2626",
    haze: 0.075,
    beam: true,
    voice: "grotesk",
    mood: "A dark stage: one restrained spotlight, haze, the audience implied.",
  },
  visuals: {},
  audio: { src: "/audio/muslum-gurses/itirazim-var.mp3", start: 134.5, end: 396.5 },
  story: {
    statement: "An objection, sung.",
    intro: {
      text: "İtirazım Var is on Mutlu Ol Yeter, the LP Modern Plak released on 23 December 1981.",
      sourceIds: ["wiki-tr-mutlu"],
    },
    paragraphs: [
      {
        text: "He did not write it. The words are by İlham Behlül Pektaş and the music by Rıfat Şanlıel; Orhan Akdeniz and Burhan Bayar produced the album.",
        sourceIds: ["wiki-tr-mutlu"],
      },
      { text: "It is counted among the important songs of arabesk.", sourceIds: ["wiki-tr-mutlu"] },
      {
        text: "The album also reached listeners on cassette through Uzelli Müzik, and in 1998 he recorded the song again for Müslüm Gürses Klasikleri on Elenor Müzik.",
        sourceIds: ["wiki-tr-mutlu"],
      },
    ],
    moment: { year: 1981, title: "23 December", detail: "Mutlu Ol Yeter on Modern Plak", sourceIds: ["wiki-tr-mutlu"] },
  },
  timeline: [
    { year: 1953, title: "Born in Halfeti", sourceIds: ["wiki-tr-gurses"] },
    { year: 1968, title: "First 45", detail: "Ömür Plak", sourceIds: ["wiki-tr-gurses"] },
    { year: 1969, title: "Sevda Yüklü Kervanlar", detail: "About 300,000 copies", sourceIds: ["wiki-tr-gurses"] },
    { year: 1979, title: "İsyankar", detail: "First film", sourceIds: ["wiki-tr-gurses"] },
    { year: 1981, title: "Mutlu Ol Yeter", detail: "İtirazım Var", sourceIds: ["wiki-tr-mutlu"] },
    { year: 1986, title: "Küskünüm", sourceIds: ["wiki-tr-gurses"] },
    { year: 1998, title: "Klasikleri", detail: "Records the song again", sourceIds: ["wiki-tr-mutlu"] },
    { year: 2013, title: "Dies in Istanbul", detail: "3 March", sourceIds: ["wiki-tr-gurses"] },
  ],
  statistics: [
    { value: 300000, label: "Copies of Sevda Yüklü Kervanlar", context: "1969, approximate", sourceIds: ["wiki-tr-gurses"] },
    { value: 40, label: "Films", context: "Approximately, from 1979", sourceIds: ["wiki-tr-gurses"] },
  ],
  awards: [],
  era: {
    year: 1981,
    city: "Istanbul",
    headline: "Arabesk on stage and on screen.",
    facets: {
      music: {
        text: "The LP gathers arabesk songs written for his voice by others. Here the words are İlham Behlül Pektaş's and the music Rıfat Şanlıel's.",
        sourceIds: ["wiki-tr-mutlu"],
      },
      cinema: { text: "He had begun acting two years earlier, in İsyankar. He would make about forty films.", sourceIds: ["wiki-tr-gurses"] },
      listening: { text: "Released on LP, the album also travelled on cassette.", sourceIds: ["wiki-tr-mutlu"] },
      world: {
        text: "The same year, in the same city, Barış Manço released Sözüm Meclisten Dışarı. Two very different Istanbul records of 1981.",
        sourceIds: ["wiki-tr-sozum"],
      },
    },
    objects: [
      { kind: "spotlight", label: "Stage spotlight", position: [-4.4, 0, -1.8], rotationY: 0.6, revealAt: 0.2, essential: true },
      { kind: "microphone", label: "Stage microphone", position: [3.4, 0, -1.0], rotationY: -0.3, revealAt: 0.4, essential: true },
      { kind: "filmposter", label: "Film poster", position: [4.9, 0, -2.6], rotationY: -0.55, revealAt: 0.6 },
      { kind: "poster", label: "Concert bill", position: [-3.2, 0, 2.3], rotationY: 0.4, revealAt: 0.75 },
      { kind: "singles", label: "Earlier 45s", position: [2.8, 0, 2.6], rotationY: -0.2, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["wiki-tr-mutlu", "wiki-tr-gurses", "wiki-tr-sozum"]),
  relatedRecords: ["ferdi-tayfur-cesme", "orhan-gencebay-bir-teselli-ver", "baris-manco-gulpembe"],
  discovery: { decade: "1980s", moods: ["Defiant", "Longing"] },
};
