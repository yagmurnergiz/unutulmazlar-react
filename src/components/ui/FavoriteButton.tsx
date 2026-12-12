import { useFavorites } from "@/store/favoritesStore";

/** Bir plağı favorilere ekler / çıkarır. Durum LocalStorage'da kalıcıdır. */
export default function FavoriteButton({ slug, title, className = "" }: { slug: string; title: string; className?: string }) {
  const active = useFavorites((s) => s.slugs.includes(slug));
  const toggle = useFavorites((s) => s.toggle);
  return (
    <button
      type="button"
      className={`fav-button ${className}`}
      aria-pressed={active}
      aria-label={active ? `${title} favorilerden çıkar` : `${title} favorilere ekle`}
      title={active ? "Favorilerden çıkar" : "Favorilere ekle"}
      data-cursor={active ? "Çıkar" : "Ekle"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
