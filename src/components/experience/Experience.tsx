
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getRecord, indexOfSlug } from "@/data";
import { useExperience, type Chapter } from "@/store/experienceStore";
import { audio } from "@/audio/AudioEngine";
import { runtime, measureSections } from "@/experience/runtime";
import { resolveTrack, reresolve } from "@/experience/director";
import { FULL_TRACK } from "@/experience/shots";
import { tickChoreography, resetForNewRecord } from "@/experience/choreography";
import { selectSlug } from "@/experience/selector";
import { useSelectorInput } from "@/hooks/useSelectorInput";
import SelectorChapter from "@/components/chapters/SelectorChapter";
import RecordChapter from "@/components/chapters/RecordChapter";
import StoryChapter from "@/components/chapters/StoryChapter";
import ArtistChapter from "@/components/chapters/ArtistChapter";
import ImpactChapter from "@/components/chapters/ImpactChapter";
import EraChapter from "@/components/chapters/EraChapter";
import DiscoveryChapter from "@/components/chapters/DiscoveryChapter";
import SiteFooter from "@/components/ui/SiteFooter";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const ORDER: Chapter[] = ["selector", "record", "story", "artist", "impact", "era", "discovery"];

function mix(hex: string, withHex: string, t: number) {
  const a = parseInt(hex.slice(1), 16);
  const b = parseInt(withHex.slice(1), 16);
  const c = [16, 8, 0].map((s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * The whole museum on one page.
 *
 * The record at the centre of the rail is the only source of truth for what
 * follows: THE RECORD, THE STORY, THE ARTIST, THE IMPACT, THE ERA, the audio
 * and the KEEP DIGGING shelf all read `activeSlug`. The server renders the
 * record in the URL so every memory is indexable; after that the rail owns it.
 */
export default function Experience({ initialSlug, keepSelection = false }: { initialSlug: string; keepSelection?: boolean }) {
  const storeSlug = useExperience((s) => s.activeSlug);
  const record = getRecord(storeSlug ?? initialSlug) ?? getRecord(initialSlug)!;
  const first = useRef(true);
  useSelectorInput();

  // register with the persistent stage; position the rail on the URL's record
  useEffect(() => {
    const st = useExperience.getState();
    // coming back to the front door keeps the record the visitor last had in front of them
    const slug = keepSelection && st.activeSlug ? st.activeSlug : initialSlug;
    selectSlug(slug, { immediate: true, initial: true });
    runtime.railPos = indexOfSlug(slug);
    st.setStageActive(true);
    gsap.ticker.add(tickChoreography);
    return () => {
      gsap.ticker.remove(tickChoreography);
      useExperience.getState().setStageActive(false);
      if (useExperience.getState().hasEntered) audio.stop(0.8);
    };
  }, [initialSlug]);

  // the world of the active record: accent, typographic voice, measurements
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", record.world.accent);
    root.style.setProperty("--accent-ink", mix(record.world.accent, "#f1efe9", 0.62));
    root.dataset.voice = record.world.voice;
    root.dataset.format = record.media.format;
    if (!first.current) resetForNewRecord();
    first.current = false;
    void audio.prepare(record);
  }, [record]);

  // chapters are re-rendered for the new record: re-measure and re-bind
  useEffect(() => {
    const refresh = () => {
      measureSections();
      reresolve();
    };
    measureSections();
    resolveTrack(FULL_TRACK);
    const triggers = ORDER.map((id) =>
      ScrollTrigger.create({
        trigger: `[data-chapter="${id}"]`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => {
          if (self.isActive) useExperience.getState().setChapter(id);
        },
      }),
    );
    ScrollTrigger.addEventListener("refresh", refresh);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      triggers.forEach((t) => t.kill());
      ScrollTrigger.removeEventListener("refresh", refresh);
    };
  }, [record.slug]);

  // the era announces itself with the sound of a radio dial, once per visit
  useEffect(() => {
    let sounded = false;
    return useExperience.subscribe((s) => {
      if (s.chapter === "era" && !sounded && s.hasEntered) {
        sounded = true;
        audio.playFx("radio", 0.35);
      }
    });
  }, [record.slug]);

  return (
    <>
      <SelectorChapter record={record} />
      <div key={record.slug} className="memory">
        <RecordChapter record={record} />
        <StoryChapter record={record} />
        <ArtistChapter record={record} />
        <ImpactChapter record={record} />
        <EraChapter record={record} />
        <DiscoveryChapter record={record} />
      </div>
      <SiteFooter />
      {/* darkness between two memories, see goToRecord */}
      <div className="travel-veil" aria-hidden="true" />
    </>
  );
}
