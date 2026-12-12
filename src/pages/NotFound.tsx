import Link from "@/lib/Link";

export default function NotFound() {
  return (
    <div className="page">
      <h1 className="page-title t-display">Not filed</h1>
      <p className="page-lede">
        There is no record at this address. It may have moved, or it may not be in the archive yet.
      </p>
      <p className="page-lede">
        <Link href="/archive">Browse the archive</Link>
      </p>
    </div>
  );
}
