import { LiveWave } from "../../molecules/LiveDictation";

function RecorderIcon({ d }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

// Controls shown while a voice note is being recorded or is on pause.
export default function RecorderPanel({ voice, chat, long }) {
  return (
    <div role="group" aria-label={chat.recorderLabel} className="flex w-full flex-col gap-3 rounded-2xl bg-(--surface-muted) p-3">
        <div className="flex items-center gap-3">
          <span className="txt flex shrink-0 items-center gap-2 text-sm tabular-nums">
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full bg-(--error) ${voice.paused ? "opacity-40" : "animate-pulse"}`} />
            {Math.floor(voice.seconds / 60)}:{String(voice.seconds % 60).padStart(2, "0")}
          </span>
          <LiveWave stream={voice.stream} paused={voice.paused} />
          <span className="txt shrink-0 text-xs text-(--azul)">
            {voice.paused ? chat.pausedLabel : voice.canDictate ? chat.liveLabel : chat.recording}
          </span>
        </div>
        <p className="txt text-xs">
          {voice.paused ? chat.pausedHint : voice.canDictate ? (long ? chat.dictating : chat.dictatingShort) : long ? chat.noDictation : chat.noDictationShort}
        </p>
        <div className="grid grid-cols-4 gap-2">
          {[
            ["discard", chat.short.discard, "M5 7h14M10 7V4h4v3m3 0-1 13H8L7 7", () => voice.stop({ keep: false })],
            voice.paused
              ? ["resume", chat.short.resume, "M8 5v14l11-7Z", voice.resume]
              : ["pause", chat.short.pause, "M9 5v14M15 5v14", voice.pause],
            ["stop", chat.short.stop, "M7 7h10v10H7Z", () => voice.stop()],
            ["sendAudio", chat.short.send, "M3 4l18 8-18 8 3-8Zm3 8h9", () => voice.stop({ send: true })],
          ].map(([tip, label, d, onClick]) => (
            <button
              key={tip}
              type="button"
              onClick={onClick}
              data-tip={tip}
              className={`txt flex cursor-pointer flex-col items-center gap-1 rounded-2xl border py-2 text-xs focus-ring ${tip === "sendAudio" ? "border-(--azul) bg-(--azul) text-white" : "border-(--gris) bg-(--surface) sm:hover:border-(--azul)"}`}
            >
              <RecorderIcon d={d} />
              {label}
            </button>
          ))}
        </div>
      </div>
  );
}
