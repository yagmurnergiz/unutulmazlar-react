import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const selda: RecordEntry = {
  id: "rec-005",
  slug: "selda-bagcan-ince-ince-bir-kar-yagar",
  catalogue: "004",
  song: {
    title: "İnce İnce Bir Kar Yağar",
    year: 1976,
    genre: ["Turkish Folk", "Anadolu Rock"],
    duration: "3:44",
    album: "Selda",
    composers: ["Âşık Mahzuni Şerif"],
    lyricists: ["Âşık Mahzuni Şerif"],
    label: "Türküola",
    format: "LP, track 2",
    release: {
      text: "The second track of Selda, a gatefold LP Türküola released in 1976.",
      sourceIds: ["discogs-selda-1976"],
    },
    lyricsNote: "Credited to Âşık Mahzuni Şerif. The text is not reproduced here until a lyrics licence is in place.",
  },
  media: { format: "lp", description: "12\" LP, 33⅓ rpm, gatefold" },
  artist: {
    slug: "selda-bagcan",
    name: "Selda Bağcan",
    nameSplit: ["Selda", "Bağcan"],
    image: "/images/artists/selda-bagcan.webp",
    imageCredit: "Cover of the compilation 40 Yılın 40 Şarkısı",
    birth: "1948-12-14",
    roles: ["Singer", "Songwriter", "Musician"],
    biography: [
      { text: "Born in Muğla in December 1948. Her first album, Türkülerimiz 1, came out in 1974.", sourceIds: ["wiki-en-selda"] },
      {
        text: "Her music moves between Turkish folk, folk rock, psychedelic folk and protest song.",
        sourceIds: ["wiki-en-selda"],
      },
      {
        text: "After the 1980 coup she was prosecuted for her political songs. She was imprisoned three times between 1981 and 1984, and her passport was withheld until 1987.",
        sourceIds: ["wiki-en-selda"],
      },
    ],
    albums: [
      { title: "Türkülerimiz 1", year: 1974 },
      { title: "Selda", year: 1976 },
    ],
    significance: {
      text: "Her recordings have been sampled by musicians far outside Turkey, Mos Def among them.",
      sourceIds: ["wiki-en-selda"],
    },
  },
  world: {
    accent: "#6E5A2E",
    paper: "#EAE0C8",
    key: "#F3E4C4",
    rim: "#B08A4A",
    haze: 0.028,
    voice: "grotesk",
    mood: "Earthy and archival: paper-warm key, ochre rim, a saz and a tape machine.",
  },
  visuals: {},
  audio: { src: "/audio/selda-bagcan/ince-ince-bir-kar-yagar.mp3", start: 81.5, end: 223 },
  story: {
    statement: "A folk song that travelled.",
    intro: {
      text: "İnce İnce Bir Kar Yağar is the second track on Selda, the LP Türküola released in 1976. The album also carries Yaz Gazeteci and Mehmet Emmi.",
      sourceIds: ["discogs-selda-1976"],
    },
    paragraphs: [
      {
        text: "The song is credited to Âşık Mahzuni Şerif, the poet and saz player whose songs she recorded.",
        sourceIds: ["rapertuar-selda"],
        draft: true,
      },
      {
        text: "Decades later the producer Oh No sampled her recording on Heavy, and Mos Def's Supermagic, the opening track of his 2009 album The Ecstatic, was built on it.",
        sourceIds: ["whosampled-supermagic", "rapertuar-selda"],
      },
    ],
    moment: { year: 1976, title: "Selda", detail: "Gatefold LP on Türküola", sourceIds: ["discogs-selda-1976"] },
  },
  timeline: [
    { year: 1948, title: "Born in Muğla", sourceIds: ["wiki-en-selda"] },
    { year: 1974, title: "Türkülerimiz 1", detail: "First album", sourceIds: ["wiki-en-selda"] },
    { year: 1976, title: "Selda", detail: "İnce İnce Bir Kar Yağar", sourceIds: ["discogs-selda-1976"] },
    { year: 1981, title: "Prosecuted", detail: "Imprisoned three times by 1984", sourceIds: ["wiki-en-selda"] },
    { year: 1987, title: "Passport returned", sourceIds: ["wiki-en-selda"] },
    { year: 2009, title: "Supermagic", detail: "Her recording under Mos Def's track", sourceIds: ["whosampled-supermagic"] },
  ],
  statistics: [],
  awards: [],
  era: {
    year: 1976,
    city: "Istanbul",
    headline: "Folk songs with a voltage.",
    facets: {
      music: {
        text: "Selda set âşık poetry and folk songs to electric arrangements, the meeting of saz tradition and rock that ran through the decade.",
        sourceIds: ["wiki-en-selda"],
      },
      culture: {
        text: "Within five years of this record the 1980 coup came. Her political songs led to prosecution and three prison terms.",
        sourceIds: ["wiki-en-selda"],
      },
      listening: { text: "Türküola issued the album as a gatefold LP.", sourceIds: ["discogs-selda-1976"] },
      world: {
        text: "A generation later the record was travelling again, through samples in American hip-hop.",
        sourceIds: ["whosampled-supermagic"],
      },
    },
    objects: [
      { kind: "baglama", label: "Bağlama", position: [-3.0, 0, 2.2], rotationY: 0.4, revealAt: 0.2, essential: true },
      { kind: "reel", label: "Reel-to-reel recorder", position: [4.6, 0, -1.8], rotationY: -0.5, revealAt: 0.4, essential: true },
      { kind: "microphone", label: "Studio microphone", position: [-4.4, 0, -1.4], rotationY: 0.3, revealAt: 0.6 },
      { kind: "newspaper", label: "Daily paper", position: [0.8, 0, 3.3], rotationY: 0.15, revealAt: 0.75 },
      { kind: "radio", label: "Valve radio", position: [3.5, 0, 2.1], rotationY: -0.4, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["discogs-selda-1976", "wiki-en-selda", "rapertuar-selda", "whosampled-supermagic"]),
  relatedRecords: ["cem-karaca-tamirci-ciragi", "neset-ertas-neredesin-sen", "erkin-koray-cemalim"],
  discovery: { decade: "1970s", moods: ["Defiant", "Rooted"] },
};
