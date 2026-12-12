import { getFeatured } from "@/data";
import Experience from "@/components/experience/Experience";
import { JsonLd, recordJsonLd } from "@/lib/seo";
import { useMeta } from "@/lib/useMeta";

/** The front door is the featured record. */
export default function HomePage() {
  useMeta({ canonical: "/" });
  const record = getFeatured();
  return (
    <>
      <JsonLd data={recordJsonLd(record)} />
      <Experience initialSlug={record.slug} keepSelection />
    </>
  );
}
