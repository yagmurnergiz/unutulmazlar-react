import { useParams } from "react-router-dom";
import { getRecord } from "@/data";
import Experience from "@/components/experience/Experience";
import { JsonLd, recordJsonLd, recordMetadata } from "@/lib/seo";
import { useMeta } from "@/lib/useMeta";
import NotFound from "@/pages/NotFound";

export default function RecordPage() {
  const { slug = "" } = useParams();
  const record = getRecord(slug);
  useMeta(record ? recordMetadata(record, `/record/${record.slug}`) : { title: "Not filed" });
  if (!record) return <NotFound />;
  return (
    <>
      <JsonLd data={recordJsonLd(record)} />
      <Experience initialSlug={record.slug} />
    </>
  );
}
