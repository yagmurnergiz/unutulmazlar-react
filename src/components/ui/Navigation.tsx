
import Link from "@/lib/Link";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useExperience } from "@/store/experienceStore";
import SoundToggle from "./SoundToggle";
import { runtime } from "@/experience/runtime";
import { useFavorites } from "@/store/favoritesStore";

const LINKS = [
  { href: "/archive", label: "Archive" },
  { href: "/decade/1970s", label: "Decades", match: "/decade" },
  { href: "/genre/arabesk", label: "Genres", match: "/genre" },
  { href: "/favorites", label: "Favorites" },
  { href: "/about", label: "About" },
];

export default function Navigation() {
  const { pathname } = useLocation();
  const chapter = useExperience((s) => s.chapter);
  const stageActive = useExperience((s) => s.stageActive);
  const menuOpen = useExperience((s) => s.menuOpen);
  const setMenuOpen = useExperience((s) => s.setMenuOpen);
  const setSearchOpen = useExperience((s) => s.setSearchOpen);
  const favCount = useFavorites((s) => s.slugs.length);
  // recede inside a memory, but never disappear
  const dim = stageActive && chapter !== "selector" && chapter !== "discovery";

  useEffect(() => setMenuOpen(false), [pathname, setMenuOpen]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const isCurrent = (l: (typeof LINKS)[number]) => pathname.startsWith(l.match ?? l.href);

  return (
    <>
      <header className="nav" data-dim={dim ? "true" : "false"}>
        <Link
          href="/"
          className="wordmark"
          aria-label="UNUTULMAZLAR, Türkiye'nin ses hafızası. Home"
          onClick={(e) => {
            // already on the museum page: go back up to the rail instead of reloading it
            if (!stageActive) return;
            e.preventDefault();
            if (runtime.lenis) runtime.lenis.scrollTo(0, { duration: 2.4 });
            else window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span>UNUTULMAZLAR</span>
          <span className="wordmark-sub" lang="tr">
            TÜRKİYE&apos;NİN SES HAFIZASI
          </span>
        </Link>
        <nav aria-label="Primary" className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hide-mobile link-line" aria-current={isCurrent(l) ? "page" : undefined}>
              {l.label}
              {l.href === "/favorites" && favCount > 0 && <sup className="fav-count">{favCount}</sup>}
            </Link>
          ))}
          <button type="button" className="hide-mobile link-line" onClick={() => setSearchOpen(true)} aria-keyshortcuts="Control+K /">
            Search
          </button>
          <SoundToggle />
          <button type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>
      </header>
      <div id="mobile-menu" className="mobile-menu" data-open={menuOpen ? "true" : "false"} aria-hidden={!menuOpen} inert={!menuOpen}>
        <Link href="/">The archive rail</Link>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            setSearchOpen(true);
          }}
        >
          Search
        </button>
      </div>
    </>
  );
}
