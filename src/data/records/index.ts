import type { RecordEntry } from "../types";
import { karaca } from "./karaca";
import { manco } from "./manco";
import { koray } from "./koray";
import { selda } from "./selda";
import { gencebay } from "./gencebay";
import { tayfur } from "./tayfur";
import { gurses } from "./gurses";
import { mfo } from "./mfo";
import { muren } from "./muren";
import { ertas } from "./ertas";
import { seyyan } from "./seyyan";

/**
 * The selector rail, left to right. It is circular: moving left from the
 * first record reaches the last. Cem Karaca sits left of Barış Manço, Erkin
 * Koray right of him; the far end of the rail is the 1930s.
 */
export const RECORDS: RecordEntry[] = [karaca, manco, koray, selda, gencebay, tayfur, gurses, mfo, muren, ertas, seyyan];

export const FEATURED_SLUG = manco.slug;
