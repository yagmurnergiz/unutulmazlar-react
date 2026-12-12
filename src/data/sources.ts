import type { Source } from "./types";

const ACCESSED = "2026-09-26";

/** Shared source registry. Records reference these by id. */
export const SOURCES: Record<string, Source> = {
  "wiki-en-manco": {
    id: "wiki-en-manco",
    title: "Barış Manço",
    url: "https://en.wikipedia.org/wiki/Bar%C4%B1%C5%9F_Man%C3%A7o",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "wiki-tr-manco": {
    id: "wiki-tr-manco",
    title: "Barış Manço",
    url: "https://tr.wikipedia.org/wiki/Bar%C4%B1%C5%9F_Man%C3%A7o",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
  },
  "wiki-tr-gulpembe": {
    id: "wiki-tr-gulpembe",
    title: "Gülpembe",
    url: "https://tr.wikipedia.org/wiki/G%C3%BClpembe",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
    note: "Infobox lists 1991, the year of the CD and cassette reissue. The album article dates the original LP to 1981.",
  },
  "wiki-tr-sozum": {
    id: "wiki-tr-sozum",
    title: "Sözüm Meclisten Dışarı",
    url: "https://tr.wikipedia.org/wiki/S%C3%B6z%C3%BCm_Meclisten_D%C4%B1%C5%9Far%C4%B1",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
  },
  "wiki-en-mtv": {
    id: "wiki-en-mtv",
    title: "MTV",
    url: "https://en.wikipedia.org/wiki/MTV",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "wiki-en-karaca": {
    id: "wiki-en-karaca",
    title: "Cem Karaca",
    url: "https://en.wikipedia.org/wiki/Cem_Karaca",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "discogs-tamirci": {
    id: "discogs-tamirci",
    title: "Cem Karaca, Dervişan: Tamirci Çırağı / Nerdesin (7\", 45 RPM, 1975)",
    url: "https://www.discogs.com/release/2635166-Cem-Karaca-Dervi%C5%9Fan-Tamirci-%C3%87%C4%B1ra%C4%9F%C4%B1-Nerdesin",
    publisher: "Discogs",
    accessedAt: ACCESSED,
  },
  "wannart-tamirci": {
    id: "wannart-tamirci",
    title: "Cem Karaca, Stanley Kubrick ve Çırak Ekseninde Bir Eser: Tamirci Çırağı",
    url: "https://wannart.com/en/icerik/27173-cem-karaca-stanley-kubrick-ve-cirak-ekseninde-bir-eser-tamirci-ciragi",
    publisher: "Wannart",
    accessedAt: ACCESSED,
    note: "Secondary source. The attributed Karaca remark needs a primary interview before publication.",
  },
  "wiki-en-koray": {
    id: "wiki-en-koray",
    title: "Erkin Koray",
    url: "https://en.wikipedia.org/wiki/Erkin_Koray",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "wiki-en-elektronik": {
    id: "wiki-en-elektronik",
    title: "Elektronik Türküler",
    url: "https://en.wikipedia.org/wiki/Elektronik_T%C3%BCrk%C3%BCler",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "wiki-en-mfo": {
    id: "wiki-en-mfo",
    title: "MFÖ",
    url: "https://en.wikipedia.org/wiki/MF%C3%96",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "wiki-tr-mfo": {
    id: "wiki-tr-mfo",
    title: "MFÖ",
    url: "https://tr.wikipedia.org/wiki/MF%C3%96",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
  },
  // ── Selda Bağcan
  "wiki-en-selda": {
    id: "wiki-en-selda",
    title: "Selda Bağcan",
    url: "https://en.wikipedia.org/wiki/Selda_Ba%C4%9Fcan",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "discogs-selda-1976": {
    id: "discogs-selda-1976",
    title: "Selda – Selda (LP, Album, 1976)",
    url: "https://www.discogs.com/master/197891-Selda-Selda",
    publisher: "Discogs",
    accessedAt: ACCESSED,
  },
  "rapertuar-selda": {
    id: "rapertuar-selda",
    title: "Selda Bağcan'ın Mos Def ve Dr. Dre'ye ilham olan yorumlaması: İnce İnce Bir Kar Yağar",
    url: "https://www.rapertuar.com/dosya/selda-bagcanin-mos-def-ve-dr-dreye-ilham-olan-yorumlamasi-ince-ince-bir-kar-yagar/",
    publisher: "Rapertuar",
    accessedAt: ACCESSED,
    note: "Secondary source for the writer credit and the sampling history.",
  },
  "whosampled-supermagic": {
    id: "whosampled-supermagic",
    title: "Mos Def's 'Supermagic' sample of Oh No's 'Heavy'",
    url: "https://www.whosampled.com/sample/4828/Mos-Def-Supermagic-Oh-No-Heavy/",
    publisher: "WhoSampled",
    accessedAt: ACCESSED,
  },
  // ── Orhan Gencebay
  "wiki-en-gencebay": {
    id: "wiki-en-gencebay",
    title: "Orhan Gencebay",
    url: "https://en.wikipedia.org/wiki/Orhan_Gencebay",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "wiki-en-gencebay-disco": {
    id: "wiki-en-gencebay-disco",
    title: "Orhan Gencebay discography",
    url: "https://en.wikipedia.org/wiki/Orhan_Gencebay_discography",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "peraplak-teselli": {
    id: "peraplak-teselli",
    title: "Orhan Gencebay – Bir Teselli Ver / Yorgun Gözler 45'lik (listing)",
    url: "https://www.peraplak.com/urun/orhan-gencebay-bir-teselli-ver-yorgun-gozler-45-lik",
    publisher: "Pera Plak",
    accessedAt: ACCESSED,
    note: "Dealer listing, used for the writer credit of both sides.",
  },
  // ── Ferdi Tayfur
  "wiki-tr-cesme": {
    id: "wiki-tr-cesme",
    title: "Çeşme / Muhtaç Etme Beni",
    url: "https://tr.wikipedia.org/wiki/%C3%87e%C5%9Fme_/_Muhta%C3%A7_Etme_Beni",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
    note: "Dates the single to 24 December 1975 on Elenor Plak. The English article gives 1976 and Uzelli Müzik; the single's own article is followed here.",
  },
  "wiki-en-tayfur": {
    id: "wiki-en-tayfur",
    title: "Ferdi Tayfur",
    url: "https://en.wikipedia.org/wiki/Ferdi_Tayfur",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  // ── Müslüm Gürses
  "wiki-tr-mutlu": {
    id: "wiki-tr-mutlu",
    title: "Mutlu Ol Yeter (Müslüm Gürses albümü)",
    url: "https://tr.wikipedia.org/wiki/Mutlu_Ol_Yeter_(M%C3%BCsl%C3%BCm_G%C3%BCrses_alb%C3%BCm%C3%BC)",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
  },
  "wiki-tr-gurses": {
    id: "wiki-tr-gurses",
    title: "Müslüm Gürses",
    url: "https://tr.wikipedia.org/wiki/M%C3%BCsl%C3%BCm_G%C3%BCrses",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
  },
  // ── Zeki Müren
  "wiki-en-muren": {
    id: "wiki-en-muren",
    title: "Zeki Müren",
    url: "https://en.wikipedia.org/wiki/Zeki_M%C3%BCren",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "wiki-tr-elbet": {
    id: "wiki-tr-elbet",
    title: "Elbet Bir Gün Buluşacağız",
    url: "https://tr.wikipedia.org/wiki/Elbet_Bir_G%C3%BCn_Bulu%C5%9Faca%C4%9F%C4%B1z",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
    note: "Stub article: gives writer, makam and usul, but no recording date.",
  },
  "peraplak-elbet": {
    id: "peraplak-elbet",
    title: "Zeki Müren – Elbet Bir Gün Buluşacağız (listing)",
    url: "https://www.peraplak.com/urun/zeki-muren-elbet-bir-gun-bulusacagiz-lp",
    publisher: "Pera Plak",
    accessedAt: ACCESSED,
    note: "Dealer listing. A 1973 Saner Plak 45 was the earliest issue found; earlier recordings may exist.",
  },
  // ── Neşet Ertaş
  "wiki-en-ertas": {
    id: "wiki-en-ertas",
    title: "Neşet Ertaş",
    url: "https://en.wikipedia.org/wiki/Ne%C5%9Fet_Erta%C5%9F",
    publisher: "Wikipedia (English)",
    accessedAt: ACCESSED,
  },
  "turkudostlari-neredesin": {
    id: "turkudostlari-neredesin",
    title: "Neredesin Sen türküsünün sözleri",
    url: "https://www.turkudostlari.net/soz.asp?turku=795",
    publisher: "Türkü Dostları",
    accessedAt: ACCESSED,
    note: "Secondary source for the writer credit and the story of the song.",
  },
  // ── Seyyan Hanım
  "wiki-tr-seyyan": {
    id: "wiki-tr-seyyan",
    title: "Seyyan Hanım",
    url: "https://tr.wikipedia.org/wiki/Seyyan_Han%C4%B1m",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
  },
  "wiki-tr-mazi": {
    id: "wiki-tr-mazi",
    title: "Mazi Kalbimde Bir Yaradır (tango)",
    url: "https://tr.wikipedia.org/wiki/Mazi_Kalbimde_Bir_Yarad%C4%B1r_(tango)",
    publisher: "Vikipedi (Turkish Wikipedia)",
    accessedAt: ACCESSED,
    note: "Dates the first recording to 1930–1931; the Seyyan Hanım article gives 1932. Shown here as the early 1930s.",
  },
  "kure-seyyan": {
    id: "kure-seyyan",
    title: "Seyyan Hanım",
    url: "https://kureansiklopedi.com/en/detay/seyyan-hanim-9e365",
    publisher: "KÜRE Ansiklopedi",
    accessedAt: ACCESSED,
  },
  "apple-tangolar": {
    id: "apple-tangolar",
    title: "Tangolar, Seyyan Hanım",
    url: "https://music.apple.com/us/album/tangolar/256939249",
    publisher: "Apple Music (release by Kalan Müzik)",
    accessedAt: ACCESSED,
    note: "Released 15 November 1996 by Kalan Müzik; 20 tracks, Hasret among them.",
  },
  "discogs-tangolar": {
    id: "discogs-tangolar",
    title: "Seyyan Hanım – Tangolar",
    url: "https://www.discogs.com/release/12093348-Seyyan-Han%C4%B1m-Tangolar",
    publisher: "Discogs",
    accessedAt: ACCESSED,
  },
};

export function pickSources(ids: string[]): Source[] {
  return ids.map((id) => {
    const s = SOURCES[id];
    if (!s) throw new Error(`Unknown source id: ${id}`);
    return s;
  });
}
