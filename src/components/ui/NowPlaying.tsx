
import { useEffect, useState } from "react";
import { useAudio } from "@/store/audioStore";
import { useExperience } from "@/store/experienceStore";
import { audio } from "@/audio/AudioEngine";
import { getRecord } from "@/data";
import { DiscIcon } from "./Icons";

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

/** Minimal player. It names what is playing and lets you stop it. */
export default function NowPlaying() {
  const status = useAudio((s) => s.status);
  const title = useAudio((s) => s.title);
  const artist = useAudio((s) => s.artist);
  const position = useAudio((s) => s.position);
  const duration = useAudio((s) => s.duration);
  const volume = useAudio((s) => s.volume);
  const muted = useAudio((s) => s.muted);
  const isPlaceholder = useAudio((s) => s.isPlaceholder);
  const slug = useExperience((s) => s.activeSlug);
  const stageActive = useExperience((s) => s.stageActive);
  const chapter = useExperience((s) => s.chapter);
  // open while the record itself is the subject; a small pill everywhere else
  // so it never sits over reading text. A manual choice holds until the chapter changes.
  const [manual, setManual] = useState<boolean | null>(null);
  useEffect(() => setManual(null), [chapter]);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const collapsed = manual ?? (narrow || !stageActive || !(chapter === "record" || chapter === "selector"));
  const setCollapsed = (v: boolean) => setManual(v);

  // follows the visitor onto editorial pages while a record is still turning
  const visible = status === "playing" || status === "paused" || (stageActive && status === "loading");
  const playing = status === "playing";
  const record = slug ? getRecord(slug) : undefined;

  return (
    <section className="player" data-visible={visible ? "true" : "false"} data-collapsed={collapsed ? "true" : "false"} aria-label="Now playing" inert={!visible}>
      <div className="player-head">
        <DiscIcon className="player-disc" data-spinning={playing ? "true" : "false"} />
        {collapsed ? (
          <p className="player-title">
            <strong>{title}</strong> <span>{artist}</span>
          </p>
        ) : (
          <div>
            <p className="player-eyebrow">{status === "loading" ? "Preparing" : playing ? "Now playing" : "Paused"}</p>
            <p className="player-title">
              <strong>{title}</strong> <span>{artist}</span>
            </p>
          </div>
        )}
        {collapsed && (
          <button type="button" className="player-toggle" onClick={() => record && audio.toggle(record)} aria-label={playing ? "Pause" : "Play"}>
            {playing ? "Pause" : "Play"}
          </button>
        )}
        <button type="button" className="player-toggle" onClick={() => setCollapsed(!collapsed)} aria-expanded={!collapsed}>
          {collapsed ? "Open" : "Less"}
        </button>
      </div>
      {!collapsed && (
        <>
          <div className="player-time">
            <span>{fmt(position)}</span>
            <div className="player-bar" role="progressbar" aria-label="Preview progress" aria-valuemin={0} aria-valuemax={Math.round(duration)} aria-valuenow={Math.round(position)}>
              <i style={{ transform: `scaleX(${duration ? position / duration : 0})` }} />
            </div>
            <span>{fmt(duration)}</span>
          </div>
          <div className="player-controls">
            <button type="button" onClick={() => record && audio.toggle(record)} aria-label={playing ? "Pause" : "Play"}>
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" onClick={() => audio.setMuted(!muted)} aria-pressed={muted}>
              {muted ? "Unmute" : "Mute"}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              aria-label="Volume"
              onChange={(e) => audio.setVolume(Number(e.target.value))}
            />
          </div>
          {isPlaceholder && <p className="player-note">Placeholder tone study. The licensed preview of this recording is not connected yet.</p>}
        </>
      )}
    </section>
  );
}
