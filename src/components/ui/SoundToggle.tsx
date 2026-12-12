
import { useAudio } from "@/store/audioStore";
import { audio } from "@/audio/AudioEngine";

export default function SoundToggle() {
  const muted = useAudio((s) => s.muted);
  const unlocked = useAudio((s) => s.unlocked);
  const on = unlocked && !muted;
  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={on}
      aria-label={on ? "Sound on. Mute" : "Sound off. Unmute"}
      onClick={async () => {
        if (!unlocked) {
          await audio.unlock();
          audio.setMuted(false);
          audio.startRoomTone();
          return;
        }
        audio.setMuted(!muted);
      }}
    >
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      Sound
    </button>
  );
}
