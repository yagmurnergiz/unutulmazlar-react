
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/lib/Link";
import { useNavigate } from "react-router-dom";
import { useExperience } from "@/store/experienceStore";
import { displayYear, searchRecords } from "@/data";
import { runtime } from "@/experience/runtime";

/** SEARCH ARCHIVE. Opens on the nav button, Ctrl/Cmd+K or "/". */
export default function SearchOverlay() {
  const open = useExperience((s) => s.searchOpen);
  const setOpen = useExperience((s) => s.setSearchOpen);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();
  const results = useMemo(() => searchRecords(q), [q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.("input, textarea, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "Escape" && useExperience.getState().searchOpen) {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement;
      runtime.lenis?.stop();
      setActive(0);
      requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
    } else {
      runtime.lenis?.start();
      returnFocus.current?.focus?.({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => setActive(0), [q]);

  const close = () => setOpen(false);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      // handled by the document listener
      return;
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      close();
      navigate(`/record/${results[active].slug}`);
    } else if (e.key === "Tab") {
      // keep focus inside the dialog
      const nodes = (e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>("input, a, button");
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div
      className="search"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-label"
      data-open={open ? "true" : "false"}
      inert={!open}
      onKeyDown={onKeyDown}
      data-lenis-prevent
    >
      <button type="button" className="search-close" onClick={close}>
        Close <span className="sr-only">search</span>
      </button>
      <label id="search-label" htmlFor="search-input" className="search-label">
        SEARCH ARCHIVE
      </label>
      <input
        id="search-input"
        ref={input}
        type="search"
        autoComplete="off"
        spellCheck={false}
        placeholder="Search artist, song, year or genre..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        role="combobox"
        aria-expanded={results.length > 0}
        aria-controls="search-results"
        aria-activedescendant={results[active] ? `sr-${results[active].slug}` : undefined}
      />
      {results.length > 0 ? (
        <div id="search-results" className="search-results" role="listbox" aria-label="Results">
          {results.map((r, i) => (
            <Link
              key={r.slug}
              id={`sr-${r.slug}`}
              href={`/record/${r.slug}`}
              role="option"
              aria-selected={i === active}
              data-active={i === active ? "true" : "false"}
              onClick={close}
              onMouseEnter={() => setActive(i)}
            >
              <span className="t-index">{r.catalogue}</span>
              <span className="artist" lang="tr">{r.artist.name}</span>
              <span className="title">{r.song.title}</span>
              <span>{displayYear(r)}</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="search-empty" role="status">
          Nothing in the archive matches “{q}”. Try an artist, a year like 1974, or a genre like Anadolu rock.
        </p>
      )}
    </div>
  );
}
