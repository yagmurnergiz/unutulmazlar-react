import Link from "@/lib/Link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <p>
        UNUTULMAZLAR. <span lang="tr">Türkiye&apos;nin ses hafızası.</span>
      </p>
      <nav aria-label="Footer">
        <Link href="/archive">Archive</Link>
        <Link href="/genre/arabesk">Arabesk</Link>
        <Link href="/genre/tango">Tango</Link>
        <Link href="/decade/1970s">1970s</Link>
        <Link href="/about">About</Link>
      </nav>
    </footer>
  );
}
