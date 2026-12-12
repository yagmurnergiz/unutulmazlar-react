import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "@/components/shell/AppShell";
import HomePage from "@/pages/HomePage";
import RecordPage from "@/pages/RecordPage";
import ArchivePage from "@/pages/ArchivePage";
import AboutPage from "@/pages/AboutPage";
import ArtistPage from "@/pages/ArtistPage";
import DecadePage from "@/pages/DecadePage";
import GenrePage from "@/pages/GenrePage";
import FavoritesPage from "@/pages/FavoritesPage";
import NotFound from "@/pages/NotFound";

/** Next.js app/ klasöründeki dosya tabanlı rotaların React Router karşılığı. */
export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/record/seyyan-hanim-mazi" element={<Navigate to="/record/seyyan-hanim-hasret" replace />} />
        <Route path="/record/:slug" element={<RecordPage />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/artist/:slug" element={<ArtistPage />} />
        <Route path="/decade/:decade" element={<DecadePage />} />
        <Route path="/genre/:genre" element={<GenrePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AppShell>
  );
}
