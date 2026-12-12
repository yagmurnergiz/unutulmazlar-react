import type { RecordEntry } from "../types";
import { pickSources } from "../sources";

export const seyyan: RecordEntry = {
  id: "rec-011",
  slug: "seyyan-hanim-hasret",
  catalogue: "011",
  song: {
    title: "Hasret",
    genre: ["Tango"],
    format: "Shellac disc, 78 rpm",
    release: {
      text: "The original disc of Hasret, its date and its writers have not been established in this research. The recording is known today from Tangolar, the collection of her tangos that Kalan Müzik released on 15 November 1996.",
      sourceIds: ["apple-tangolar", "discogs-tangolar"],
      draft: true,
    },
    lyricsNote: "The text is not reproduced here until a lyrics licence is in place.",
  },
  media: {
    format: "shellac78",
    description: "10\" shellac, 78 rpm",
    note: {
      text: "She recorded on shellac for Columbia, Sahibinin Sesi and Odeon. Which disc carried Hasret has not been identified, so a 78 of her recording years stands in.",
      sourceIds: ["kure-seyyan"],
      draft: true,
    },
  },
  artist: {
    slug: "seyyan-hanim",
    name: "Seyyan Hanım",
    nameSplit: ["Seyyan", "Hanım"],
    image: "/images/artists/seyyan-hanim.jpg",
    imageCredit: "Cover of Tangolar, Kalan Müzik",
    birth: "1913",
    death: "1989-05-16",
    roles: ["Singer"],
    biography: [
      {
        text: "Born in Salonika in 1913. At sixteen she sang at a school concert at the Kadıköy operetta stage and was noticed by Kaptanzade Ali Rıza Bey.",
        sourceIds: ["wiki-tr-seyyan"],
      },
      {
        text: "She made about fifty records for Sahibinin Sesi and sang tango, rumba and foxtrot, above all tango. From 1930 to 1932 she performed at the Moulin Rouge on İstiklal Caddesi.",
        sourceIds: ["wiki-tr-seyyan"],
      },
      {
        text: "Rediscovered in 1978, she sang again on radio and gave a concert at the Atatürk Cultural Centre on 17 January 1979.",
        sourceIds: ["wiki-tr-seyyan"],
      },
    ],
    significance: { text: "She is remembered as a pioneer for women on the Turkish stage.", sourceIds: ["wiki-tr-seyyan"] },
  },
  world: {
    accent: "#B9AB8A",
    paper: "#1A1714",
    key: "#E8ECF2",
    rim: "#E6D8B8",
    haze: 0.03,
    voice: "serif",
    mood: "Black and ivory: shellac, a gramophone, early radio, 1930s letterforms. No sepia.",
  },
  visuals: {},
  audio: { src: "/audio/seyyan-hanim/hasret.mp3", start: 88, end: 220 },
  story: {
    statement: "A tango of longing, in the voice that first sang tango in Turkish.",
    intro: {
      text: "Hasret is one of the tangos Seyyan Hanım recorded. It reaches listeners today through Tangolar, the collection of her recordings that Kalan Müzik released in 1996.",
      sourceIds: ["apple-tangolar", "discogs-tangolar"],
    },
    paragraphs: [
      {
        text: "Her first records were made for Columbia. She went on to record for Sahibinin Sesi and Odeon, about fifty records in all.",
        sourceIds: ["kure-seyyan", "wiki-tr-seyyan"],
      },
      {
        text: "Her name is tied above all to Mazi Kalbimde Bir Yaradır, with music by Necip Celal Andel: the first Turkish-language tango put on record, in her voice.",
        sourceIds: ["wiki-tr-mazi"],
      },
      {
        text: "Tango settled into Turkish entertainment as a dance, and record companies kept pressing tango records without a break until 1965.",
        sourceIds: ["wiki-tr-mazi"],
      },
    ],
    moment: { year: 1996, title: "Tangolar", detail: "Kalan Müzik gathers her tangos, Hasret among them", sourceIds: ["apple-tangolar"] },
  },
  timeline: [
    { year: 1913, title: "Born in Salonika", sourceIds: ["wiki-tr-seyyan"] },
    { year: 1928, title: "Mazi is written", detail: "By Necip Celal Andel", sourceIds: ["wiki-tr-mazi"] },
    { year: 1930, title: "Moulin Rouge", detail: "Sings on İstiklal until 1932", sourceIds: ["wiki-tr-seyyan"] },
    { year: 1932, title: "Mazi on shellac", detail: "The first Turkish tango; sources differ by a year or two", sourceIds: ["wiki-tr-seyyan", "wiki-tr-mazi"] },
    { year: 1978, title: "Rediscovered", sourceIds: ["wiki-tr-seyyan"] },
    { year: 1979, title: "Atatürk Cultural Centre", detail: "17 January", sourceIds: ["wiki-tr-seyyan"] },
    { year: 1989, title: "Dies in Maltepe", detail: "16 May", sourceIds: ["wiki-tr-seyyan"] },
    { year: 1996, title: "Tangolar", detail: "Kalan Müzik, 20 of her recordings", sourceIds: ["apple-tangolar"] },
  ],
  statistics: [
    { value: 50, label: "Records for Sahibinin Sesi", context: "Approximately", sourceIds: ["wiki-tr-seyyan"] },
    { value: 20, label: "Recordings on Tangolar", context: "Kalan Müzik, 1996", sourceIds: ["apple-tangolar"] },
  ],
  awards: [],
  era: {
    year: 1931,
    yearLabel: "The 1930s",
    city: "Istanbul",
    headline: "Tango arrives in Turkish.",
    facets: {
      music: {
        text: "Tango, rumba and foxtrot were the new dances. Mazi made tango a Turkish form, and tango records followed for three decades.",
        sourceIds: ["wiki-tr-mazi", "wiki-tr-seyyan"],
      },
      culture: { text: "A woman singing on a public stage was still new. Seyyan Hanım is remembered as one of the first.", sourceIds: ["wiki-tr-seyyan"] },
      recording: {
        text: "Sahibinin Sesi, the Turkish arm of His Master's Voice, pressed her voice onto shellac at 78 revolutions a minute.",
        sourceIds: ["wiki-tr-seyyan", "wiki-tr-mazi"],
      },
      world: { text: "She sang at the Moulin Rouge on İstiklal Caddesi from 1930 to 1932.", sourceIds: ["wiki-tr-seyyan"] },
    },
    objects: [
      { kind: "microphone1930", label: "Recording microphone", position: [-4.0, 0, -1.4], rotationY: 0.5, revealAt: 0.2, essential: true },
      { kind: "sheetmusic", label: "Sheet music on a stand", position: [4.3, 0, -1.4], rotationY: -0.5, revealAt: 0.4, essential: true },
      { kind: "radio1930", label: "Cabinet radio", position: [-3.5, 0, 2.3], rotationY: 0.4, revealAt: 0.6 },
      { kind: "telephone1930", label: "Candlestick telephone", position: [3.4, 0, 2.3], rotationY: -0.4, revealAt: 0.75 },
      { kind: "poster", label: "Tango evening bill", position: [4.9, 0, -3.0], rotationY: -0.55, revealAt: 0.9 },
    ],
  },
  sources: pickSources(["wiki-tr-seyyan", "kure-seyyan", "apple-tangolar", "discogs-tangolar", "wiki-tr-mazi"]),
  relatedRecords: ["zeki-muren-elbet-bir-gun-bulusacagiz", "neset-ertas-neredesin-sen", "cem-karaca-tamirci-ciragi"],
  discovery: { decade: "1930s", moods: ["Elegant", "Longing"] },
};
