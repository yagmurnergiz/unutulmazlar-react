import type { RecordEntry } from "@/data/types";
import { displayYear } from "@/data";

/**
 * 2D artwork drawn on canvas. Shared by WebGL textures and the DOM fallback,
 * so a visitor without WebGL still sees the same sleeves and labels.
 * None of this imitates original record artwork: these are archive sleeves.
 */

export function fontVar(name: "--font-display" | "--font-text", fallback: string) {
  if (typeof document === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

export function hashString(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function grain(ctx: CanvasRenderingContext2D, w: number, h: number, amount: number, seed: number) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const r = rng(seed);
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

function fibres(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, count: number, seed: number) {
  const r = rng(seed);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.6;
  for (let i = 0; i < count; i++) {
    const x = r() * w;
    const y = r() * h;
    const a = r() * Math.PI * 2;
    const l = 4 + r() * 14;
    ctx.globalAlpha = 0.05 + r() * 0.08;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * 3, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
  ctx.restore();
}

function upper(s: string) {
  return s.toLocaleUpperCase("tr");
}

function fitText(ctx: CanvasRenderingContext2D, text: string, font: (px: number) => string, maxW: number, start: number) {
  let px = start;
  ctx.font = font(px);
  while (ctx.measureText(text).width > maxW && px > 8) {
    px -= 2;
    ctx.font = font(px);
  }
  return px;
}

function arcText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, radius: number, startAngle: number, spacing = 1) {
  ctx.save();
  let total = 0;
  for (const ch of text) total += ctx.measureText(ch).width * spacing;
  let a = startAngle - total / radius / 2;
  for (const ch of text) {
    const w = ctx.measureText(ch).width * spacing;
    a += w / 2 / radius;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    a += w / 2 / radius;
  }
  ctx.restore();
}

export type LabelStyle = "lp" | "single" | "shellac";

export function labelStyleOf(record: RecordEntry): LabelStyle {
  return record.media.format === "shellac78" ? "shellac" : record.media.format === "single45" ? "single" : "lp";
}

const SPEED: Record<LabelStyle, string> = { lp: "33⅓", single: "45", shellac: "78" };

/**
 * Centre label, drawn on a square canvas with the disc inscribed.
 *  lp      the archive pressing: accent field, paper ink
 *  single  a paper label with a band of colour across the spindle
 *  shellac black paper, gilt lettering and ruled rings, as 78s were printed
 */
export function drawLabel(ctx: CanvasRenderingContext2D, record: RecordEntry, side: "A" | "B", size: number, style: LabelStyle = labelStyleOf(record)) {
  const display = fontVar("--font-display", "Archivo, sans-serif");
  const text = fontVar("--font-text", "Georgia, serif");
  const c = size / 2;
  const accent = record.world.accent;
  const paper = record.world.paper;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, c, 0, Math.PI * 2);
  ctx.clip();

  let ground: string;
  let ink: string;
  if (style === "shellac") {
    ground = "#15110e";
    ink = "#cdb27a"; // gilt
  } else if (style === "single") {
    ground = side === "A" ? "#ece4d3" : paper;
    ink = "#1c1814";
  } else {
    ground = side === "A" ? accent : paper;
    ink = side === "A" ? paper : accent;
  }
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, size, size);

  if (style === "single") {
    // a band of colour through the spindle
    ctx.fillStyle = accent;
    ctx.fillRect(0, c - size * 0.1, size, size * 0.2);
  }

  const g = ctx.createRadialGradient(c * 0.8, c * 0.7, 0, c, c, c);
  g.addColorStop(0, "rgba(255,255,255,0.06)");
  g.addColorStop(1, "rgba(0,0,0,0.2)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = ink;
  ctx.lineWidth = size * (style === "shellac" ? 0.004 : 0.003);
  ctx.globalAlpha = style === "shellac" ? 0.9 : 0.5;
  for (const r of style === "shellac" ? [0.95, 0.9, 0.52] : [0.9]) {
    ctx.beginPath();
    ctx.arc(c, c, c * r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const titleFont = (px: number) => (style === "shellac" ? `600 ${px}px ${text}` : `italic 400 ${px}px ${text}`);

  ctx.font = `600 ${size * 0.032}px ${display}`;
  arcText(ctx, style === "shellac" ? "UNUTULMAZLAR  ·  ARŞİV" : "UNUTULMAZLAR  ARŞİV BASKISI", c, c, c * 0.8, -Math.PI / 2, 1.18);

  const artist = upper(record.artist.name);
  const ap = fitText(ctx, artist, (px) => `700 ${px}px ${style === "shellac" ? text : display}`, size * 0.6, size * 0.1);
  ctx.font = `700 ${ap}px ${style === "shellac" ? text : display}`;
  ctx.fillText(artist, c, c - size * (style === "single" ? 0.26 : 0.19));

  const title = record.song.title;
  const tp = fitText(ctx, title, titleFont, size * (style === "shellac" ? 0.66 : 0.6), size * 0.08);
  ctx.font = titleFont(tp);
  if (style === "single") ctx.fillStyle = "#1c1814";
  ctx.fillText(title, c, c + size * (style === "single" ? 0.24 : 0.17));

  if (style === "single") ctx.fillStyle = paper;
  ctx.font = `600 ${size * 0.036}px ${display}`;
  ctx.fillText(`${side}`, c - size * 0.3, c);
  ctx.fillText(SPEED[style], c + size * 0.3, c);
  ctx.fillStyle = ink;
  ctx.font = `500 ${size * 0.03}px ${display}`;
  const when = record.song.year ? String(record.song.year) : record.song.period ?? "";
  ctx.fillText(`UN-${record.catalogue}   ${when}`.trim(), c, c + size * 0.33);

  // spindle hole
  ctx.fillStyle = "#050505";
  ctx.beginPath();
  ctx.arc(c, c, size * 0.036, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  grain(ctx, size, size, style === "shellac" ? 22 : 14, hashString(record.slug + side));
}

/**
 * Paper company sleeve for 45s and 78s: plain stock with a die-cut window
 * that shows the label, as those sleeves were made.
 */
export function drawPaperSleeve(ctx: CanvasRenderingContext2D, record: RecordEntry, size: number) {
  const display = fontVar("--font-display", "Archivo, sans-serif");
  const text = fontVar("--font-text", "Georgia, serif");
  const seed = hashString(record.slug + "paper");
  const shellac = record.media.format === "shellac78";
  ctx.fillStyle = shellac ? "#cbbd9c" : "#d9ccb2";
  ctx.fillRect(0, 0, size, size);
  fibres(ctx, size, size, "#6b5a40", 2600, seed);
  // printed border and header
  ctx.strokeStyle = "#2a241c";
  ctx.lineWidth = size * 0.006;
  ctx.strokeRect(size * 0.05, size * 0.05, size * 0.9, size * 0.9);
  ctx.fillStyle = "#2a241c";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `${shellac ? "italic 500" : "700"} ${size * 0.052}px ${shellac ? text : display}`;
  ctx.fillText(shellac ? "Unutulmazlar Arşivi" : "UNUTULMAZLAR", size / 2, size * 0.14);
  ctx.font = `500 ${size * 0.026}px ${display}`;
  ctx.fillText(shellac ? "78 DEVİR  ·  TAŞ PLAK" : "45 DEVİR  ·  ARŞİV KOPYASI", size / 2, size * 0.19);
  // die-cut window with the label showing through
  const r = size * 0.2;
  const tmp = document.createElement("canvas");
  tmp.width = tmp.height = Math.round(r * 2);
  const tctx = tmp.getContext("2d");
  if (tctx) {
    drawLabel(tctx, record, "A", tmp.width);
    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, r * 0.98, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#0b0b0b";
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(tmp, size / 2 - r * 0.92, size / 2 - r * 0.92, r * 1.84, r * 1.84);
    ctx.restore();
  }
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = size * 0.004;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = `500 ${size * 0.03}px ${display}`;
  ctx.fillText(upper(record.artist.name), size / 2, size * 0.86);
  // handling wear
  const edge = ctx.createLinearGradient(0, 0, size, size);
  edge.addColorStop(0, "rgba(255,255,255,0.05)");
  edge.addColorStop(1, "rgba(60,40,10,0.25)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, size, size);
  grain(ctx, size, size, 20, seed);
}

/** Jacket for LPs, paper sleeve for singles and 78s. */
export function drawSleeveFor(ctx: CanvasRenderingContext2D, record: RecordEntry, size: number) {
  if (record.media.format === "single45" || record.media.format === "shellac78") drawPaperSleeve(ctx, record, size);
  else drawSleeveFront(ctx, record, size);
}

/** Front of the archive sleeve. */
export function drawSleeveFront(ctx: CanvasRenderingContext2D, record: RecordEntry, size: number) {
  const display = fontVar("--font-display", "Archivo, sans-serif");
  const text = fontVar("--font-text", "Georgia, serif");
  const seed = hashString(record.slug);
  const r = rng(seed);
  const paper = record.world.paper;
  const accent = record.world.accent;

  ctx.fillStyle = "#171513";
  ctx.fillRect(0, 0, size, size);
  fibres(ctx, size, size, "#d8d0c2", 2200, seed);

  // accent field, placed differently per record
  const fieldY = size * (0.52 + r() * 0.1);
  ctx.fillStyle = accent;
  ctx.fillRect(0, fieldY, size, size - fieldY);

  // ring wear: the record inside has pressed its circle into the card
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = size * 0.035;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, size * 0.455, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // the surname, set huge and cropped by the edge
  const parts = record.artist.name.split(" ");
  const surname = upper(parts.length > 1 ? parts[parts.length - 1] : record.artist.name);
  ctx.fillStyle = paper;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  const px = size * 0.36;
  ctx.font = `800 ${px}px ${display}`;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, size, fieldY);
  ctx.clip();
  ctx.fillText(surname, -size * 0.02, fieldY + px * 0.1);
  ctx.restore();

  ctx.font = `600 ${size * 0.03}px ${display}`;
  ctx.fillStyle = paper;
  ctx.globalAlpha = 0.85;
  ctx.fillText(upper(record.artist.name), size * 0.06, size * 0.09);
  ctx.textAlign = "right";
  ctx.fillText(`UN-${record.catalogue}`, size * 0.94, size * 0.09);
  ctx.globalAlpha = 1;

  // title on the accent field
  ctx.textAlign = "left";
  ctx.fillStyle = paper;
  const tp = fitText(ctx, record.song.title, (p) => `italic 400 ${p}px ${text}`, size * 0.86, size * 0.12);
  ctx.font = `italic 400 ${tp}px ${text}`;
  ctx.fillText(record.song.title, size * 0.06, fieldY + size * 0.16);
  ctx.font = `500 ${size * 0.028}px ${display}`;
  ctx.globalAlpha = 0.8;
  ctx.fillText(`${displayYear(record)}   ${upper(record.song.genre[0] ?? "")}`, size * 0.06, size * 0.94);
  ctx.globalAlpha = 1;

  // edge wear
  const edge = ctx.createLinearGradient(0, 0, size, size);
  edge.addColorStop(0, "rgba(255,255,255,0.05)");
  edge.addColorStop(0.5, "rgba(0,0,0,0)");
  edge.addColorStop(1, "rgba(0,0,0,0.25)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, size, size);
  grain(ctx, size, size, 18, seed + 7);
}

export function drawSleeveBack(ctx: CanvasRenderingContext2D, record: RecordEntry, size: number) {
  const display = fontVar("--font-display", "Archivo, sans-serif");
  const text = fontVar("--font-text", "Georgia, serif");
  const seed = hashString(record.slug + "back");
  ctx.fillStyle = record.world.paper;
  ctx.fillRect(0, 0, size, size);
  fibres(ctx, size, size, "#6d6152", 2600, seed);
  ctx.fillStyle = "#1a1714";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = `700 ${size * 0.05}px ${display}`;
  ctx.fillText(upper(record.song.title), size * 0.08, size * 0.14);
  ctx.font = `400 ${size * 0.028}px ${text}`;
  const lines = [
    record.artist.name,
    record.song.album ? `From ${record.song.album}` : "",
    record.song.composers?.length ? `Music: ${record.song.composers.join(", ")}` : "",
    record.song.lyricists?.length ? `Words: ${record.song.lyricists.join(", ")}` : "",
    record.song.label ? `Original label: ${record.song.label}` : "",
    displayYear(record),
  ].filter(Boolean);
  lines.forEach((l, i) => ctx.fillText(l, size * 0.08, size * 0.22 + i * size * 0.045));
  ctx.globalAlpha = 0.6;
  ctx.font = `500 ${size * 0.022}px ${display}`;
  ctx.fillText("UNUTULMAZLAR ARCHIVE SLEEVE. ORIGINAL ARTWORK NOT REPRODUCED.", size * 0.08, size * 0.92);
  ctx.globalAlpha = 1;
  grain(ctx, size, size, 16, seed);
}

/**
 * Museum placeholder for a portrait that is not yet licensed: an empty
 * print with a wall label, rather than a guess at the artist's face.
 */
export function drawPortraitPlaceholder(ctx: CanvasRenderingContext2D, record: RecordEntry, w: number, h: number) {
  const display = fontVar("--font-display", "Archivo, sans-serif");
  const text = fontVar("--font-text", "Georgia, serif");
  ctx.fillStyle = "#1b1a18";
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "rgba(255,255,255,0.10)");
  g.addColorStop(0.55, "rgba(255,255,255,0.02)");
  g.addColorStop(1, "rgba(0,0,0,0.3)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.38, 0, w * 0.5, h * 0.38, w * 0.7);
  glow.addColorStop(0, hexA(record.world.accent, 0.28));
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // film rebate, with frame numbers
  ctx.strokeStyle = "rgba(241,239,233,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9);
  ctx.fillStyle = "rgba(241,239,233,0.32)";
  ctx.font = `500 ${w * 0.022}px ${display}`;
  ctx.textAlign = "left";
  ctx.fillText(`UN-${record.catalogue}`, w * 0.07, h * 0.035);
  ctx.textAlign = "right";
  ctx.fillText(displayYear(record), w * 0.93, h * 0.035);

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(241,239,233,0.58)";
  ctx.font = `italic 400 ${w * 0.045}px ${text}`;
  ctx.fillText("Photograph awaiting licence", w / 2, h * 0.86);
  ctx.font = `600 ${w * 0.026}px ${display}`;
  ctx.fillStyle = "rgba(241,239,233,0.4)";
  ctx.fillText(upper(record.artist.name), w / 2, h * 0.9);
  grain(ctx, w, h, 26, hashString(record.slug + "portrait"));
}

export function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
