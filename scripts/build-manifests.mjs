// Next.js'teki app/audio-manifest.json/route.ts karşılığı.
// public/audio altındaki gerçekten var olan kayıtları listeler; oynatıcı yalnızca
// bu dosyaları ister. dev ve build öncesi otomatik çalışır.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const EXT = new Set([".mp3", ".m4a", ".aac", ".ogg", ".opus", ".wav", ".flac"]);

function walk(dir, base, out) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = `${base}/${entry.name}`;
    if (entry.isDirectory()) walk(full, rel, out);
    else if (EXT.has(path.extname(entry.name).toLowerCase())) out.push(rel);
  }
}

const files = [];
walk(path.join(root, "public", "audio"), "/audio", files);
fs.writeFileSync(path.join(root, "public", "audio-manifest.json"), JSON.stringify({ files }, null, 2));

const site = process.env.VITE_SITE_URL ?? "https://unutulmazlar.netlify.app";
fs.writeFileSync(path.join(root, "public", "robots.txt"), `User-agent: *\nAllow: /\n`);
console.log(`audio-manifest.json: ${files.length} kayıt · robots.txt (${site})`);
