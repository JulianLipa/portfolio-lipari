"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";

const BARS = 56;
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// The recorded audio, in the site's own style: play/pause, a waveform drawn
// from the sound itself (click or drag to seek), total length and delete.
export default function VoiceMessage({ file, onRemove }) {
  const { t } = useLanguage();
  const chat = t.contact.chat;
  const audioRef = useRef(null);
  const [peaks, setPeaks] = useState(() => Array(BARS).fill(0.3));
  const [duration, setDuration] = useState(file.seconds || 0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const context = new AudioContext();
      try {
        const sound = await context.decodeAudioData(await file.blob.arrayBuffer());
        const data = sound.getChannelData(0);
        const size = Math.floor(data.length / BARS) || 1;
        const levels = Array.from({ length: BARS }, (_, i) => {
          let max = 0;
          for (let j = i * size; j < (i + 1) * size; j += 16) max = Math.max(max, Math.abs(data[j] ?? 0));
          return max;
        });
        const top = Math.max(...levels) || 1;
        if (!alive) return;
        setPeaks(levels.map((v) => Math.max(0.12, v / top)));
        setDuration(sound.duration);
      } catch {
        // Unreadable here: the flat bars and the recorded length stay.
      } finally {
        context.close();
      }
    })();
    return () => {
      alive = false;
    };
  }, [file.blob]);

  const toggle = () => {
    const audio = audioRef.current;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };
  const seek = (to) => {
    const next = Math.min(duration, Math.max(0, to));
    audioRef.current.currentTime = next;
    setTime(next);
  };
  const seekTo = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * duration);
  };
  const played = duration ? time / duration : 0;

  return (
    <div className="flex w-full items-center gap-3 rounded-2xl bg-(--surface-muted) p-2">
      <audio
        ref={audioRef}
        src={file.url}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setTime(0)}
        onTimeUpdate={(e) => setTime(e.target.currentTime)}
      />
      <button type="button" onClick={toggle} aria-label={playing ? chat.pausePlayback : chat.playback} data-tip="playback" className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-(--azul) text-white focus-ring">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d={playing ? "M6 5h4v14H6ZM14 5h4v14h-4Z" : "M7 5v14l12-7Z"} />
        </svg>
      </button>
      <div
        role="slider"
        tabIndex={0}
        aria-label={chat.seekAudio}
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(time)}
        data-tip="seekAudio"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          seekTo(e);
        }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && seekTo(e)}
        onKeyDown={(e) => {
          const step = { ArrowLeft: -2, ArrowRight: 2 }[e.key];
          if (!step) return;
          e.preventDefault();
          seek(time + step);
        }}
        className="flex h-10 min-w-0 flex-1 cursor-pointer touch-none items-center gap-px rounded-full focus-ring"
      >
        {peaks.map((v, i) => (
          <span key={i} className={`min-w-0 flex-1 rounded-full ${i / BARS < played ? "bg-(--azul)" : "bg-(--negro)/20"}`} style={{ height: `${v * 100}%` }} />
        ))}
      </div>
      <span className="txt shrink-0 text-xs tabular-nums">
        {playing || time ? `${clock(time)} / ` : ""}
        {clock(duration)}
      </span>
      <button type="button" onClick={onRemove} aria-label={chat.remove(file.name)} data-tip="removeAudio" className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-lg focus-ring">
        ×
      </button>
    </div>
  );
}
