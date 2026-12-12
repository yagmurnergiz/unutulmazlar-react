import Link from "@/lib/Link";
import { RECORDS } from "@/data";
import ArchiveList from "@/components/archive/ArchiveList";
import SiteFooter from "@/components/ui/SiteFooter";
import { useFavorites } from "@/store/favoritesStore";
import { useMeta } from "@/lib/useMeta";

/** Ziyaretçinin kalp ile işaretlediği plaklar. Liste LocalStorage'dan okunur. */
export default function FavoritesPage() {
  useMeta({ title: "Favorites", description: "The records you have kept from the UNUTULMAZLAR archive.", canonical: "/favorites" });
  const slugs = useFavorites((s) => s.slugs);
  const clear = useFavorites((s) => s.clear);
  // eklenme sırasını koru
  const records = slugs.map((slug) => RECORDS.find((r) => r.slug === slug)).filter((r) => r !== undefined);

  return (
    <>
      <div className="page">
        <h1 className="page-title t-display">Favorites</h1>
        <p className="page-lede">
          {records.length
            ? `${records.length === 1 ? "One record" : `${records.length} records`} you kept. They stay in this browser, even after you close it.`
            : "Your shelf is empty."}
        </p>
        {records.length ? (
          <>
            <ArchiveList records={records} />
            <p className="page-lede">
              <button type="button" className="link-line" onClick={clear}>
                Clear the shelf
              </button>
            </p>
          </>
        ) : (
          <p className="page-lede fav-empty">
            Press the heart beside any record in the <Link href="/archive">archive</Link> to keep it here.
          </p>
        )}
      </div>
      <SiteFooter />
    </>
  );
}
