
import { Suspense, lazy, useEffect } from "react";

import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDeviceQuality } from "@/hooks/useDeviceQuality";
import { useExperience } from "@/store/experienceStore";
import { useAudio, readPref } from "@/store/audioStore";
import { runtime } from "@/experience/runtime";
import { audio } from "@/audio/AudioEngine";
import Navigation from "@/components/ui/Navigation";
import Gate from "@/components/ui/Gate";
import NowPlaying from "@/components/ui/NowPlaying";
import ChapterIndicator from "@/components/ui/ChapterIndicator";
import SearchOverlay from "@/components/ui/SearchOverlay";
import Cursor from "@/components/ui/Cursor";
import Grain from "@/components/ui/Grain";

const Stage = lazy(() => import("@/experience/Stage"));

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/** Lenis drives the scroll; GSAP's ticker drives Lenis; ScrollTrigger listens. */
function useSmoothScroll() {
  const reduced = useExperience((s) => s.reducedMotion);
  useEffect(() => {
    history.scrollRestoration = "manual";
    const onNativeScroll = () => {
      runtime.scrollY = window.scrollY;
    };
    if (reduced) {
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      onNativeScroll();
      return () => window.removeEventListener("scroll", onNativeScroll);
    }
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, syncTouch: false });
    runtime.lenis = lenis;
    lenis.on("scroll", () => {
      runtime.scrollY = lenis.scroll;
      ScrollTrigger.update();
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    runtime.scrollY = window.scrollY;
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (runtime.lenis === lenis) runtime.lenis = null;
    };
  }, [reduced]);
}

function usePointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      runtime.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      runtime.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  useDeviceQuality();
  useSmoothScroll();
  usePointer();
  const { pathname } = useLocation();
  const webgl = useExperience((s) => s.webgl);


  useEffect(() => {
    useAudio.getState().set({
      muted: readPref("unutulmazlar:muted", false),
      volume: readPref("unutulmazlar:volume", 0.8),
    });
    // visitors who arrive on an editorial page unlock audio with their first gesture
    const unlock = () => {
      if (useExperience.getState().hasEntered) void audio.unlock();
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.webgl = webgl;
  }, [webgl]);


  // every route starts at the top. Choosing a record on the rail rewrites the
  // URL in place (/record/…) without leaving the page, so that is not a route change.
  useEffect(() => {
    // the rail rewriting its own URL is not a navigation: stay where the visitor is
    if (pathname === runtime.railUrl && useExperience.getState().stageActive) return;
    runtime.railUrl = null;
    if (runtime.lenis) runtime.lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="atmosphere" aria-hidden="true" />
      <div id="app-root">
        <Suspense fallback={null}>
          <Stage />
        </Suspense>
        <div className="vignette" aria-hidden="true" />
        <Navigation />
        <main id="main">{children}</main>
      </div>
      <ChapterIndicator />
      <NowPlaying />
      <SearchOverlay />
      <Gate />
      <Grain />
      <Cursor />
    </>
  );
}
