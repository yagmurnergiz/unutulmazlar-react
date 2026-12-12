import { useEffect } from "react";
import { SITE } from "@/data";

export type Meta = { title?: string; description?: string; canonical?: string };

function setMeta(selector: string, attr: "name" | "property", key: string, content?: string) {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Next.js'teki `metadata` / `generateMetadata` karşılığı: başlık, açıklama ve canonical'ı günceller. */
export function useMeta({ title, description, canonical }: Meta) {
  useEffect(() => {
    const full = title ? `${title} | ${SITE.name}` : `${SITE.name}. Türkiye'nin ses hafızası.`;
    document.title = full;
    setMeta('meta[name="description"]', "name", "description", description ?? SITE.description);
    setMeta('meta[property="og:title"]', "property", "og:title", full);
    setMeta('meta[property="og:description"]', "property", "og:description", description ?? SITE.description);
    if (canonical) {
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = `${SITE.url}${canonical}`;
    }
  }, [title, description, canonical]);
}
