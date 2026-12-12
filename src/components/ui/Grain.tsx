
import { useEffect, useState } from "react";
import { useExperience } from "@/store/experienceStore";

/** Film grain: one 160px noise tile generated once, stepped by CSS. */
export default function Grain() {
  const quality = useExperience((s) => s.quality);
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const img = ctx.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    setUrl(c.toDataURL("image/png"));
  }, []);

  if (!url || quality === "low") return null;
  return <div className="grain" aria-hidden="true" style={{ backgroundImage: `url(${url})` }} />;
}
