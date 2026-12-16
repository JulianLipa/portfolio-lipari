"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";

// The whole video is one play/pause button: no native controls, volume or
// menus. Nothing but the poster downloads until the first play.
export default function VideoPlayer({ item, className = "", onExpand }) {
  const { t } = useLanguage();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) return video.pause();
    if (video.error) video.load();
    setFailed(false);
    // A pause() that interrupts play() rejects with AbortError: not a failure.
    video.play().catch((e) => e.name !== "AbortError" && setFailed(true));
  };

  // Jump to a fraction of the video, loading its metadata first if needed.
  const seek = (ratio) => {
    const video = videoRef.current;
    const to = Math.min(1, Math.max(0, ratio));
    setProgress(to);
    const apply = () => (video.currentTime = to * video.duration);
    if (video.readyState) return apply();
    video.addEventListener("loadedmetadata", apply, { once: true });
    video.preload = "metadata";
    video.load();
  };
  const seekTo = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek((e.clientX - r.left) / r.width);
  };
  const onSeekKey = (e) => {
    const step = { ArrowLeft: -5, ArrowRight: 5 }[e.key];
    if (!step) return;
    e.preventDefault();
    e.stopPropagation(); // the fullscreen gallery also uses the arrows
    seek(progress + step / (videoRef.current.duration || 100));
  };

  // Do not keep talking from off screen.
  useEffect(() => {
    const video = videoRef.current;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        playsInline
        preload="none"
        disablePictureInPicture
        poster={item.poster}
        width={item.width}
        height={item.height}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setProgress(0)}
        onTimeUpdate={(e) => setProgress(e.target.currentTime / e.target.duration || 0)}
        className="block h-full w-auto max-w-none"
      >
        <source src={item.src} type="video/mp4" onError={() => setFailed(true)} />
      </video>
      <button
        type="button"
        onClick={toggle}
        data-tip="video"
        aria-label={`${playing ? t.projects.pause : t.projects.play}: ${item.alt}`}
        className="absolute inset-0 flex cursor-pointer items-center justify-center focus-ring focus-ring-inset"
      >
        <span
          aria-hidden="true"
          className={`flex h-20 w-20 items-center justify-center rounded-full bg-(--azul) text-white transition duration-200 ${playing ? "scale-75 opacity-0" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
          </svg>
        </span>
      </button>
      {failed && (
        <p role="alert" className="txt pointer-events-none absolute inset-x-2 top-2 rounded-xl bg-(--negro) px-3 py-2 text-center text-xs text-white">
          {t.projects.videoError}
        </p>
      )}
      {onExpand && (
        <button
          type="button"
          onClick={() => {
            videoRef.current.pause();
            onExpand();
          }}
          aria-label={t.projects.openImage(item.alt)}
          data-tip="fullscreen"
          className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md focus-ring"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
          </svg>
        </button>
      )}
      <div className="absolute inset-x-3 bottom-3 rounded-full border border-white/30 bg-white/20 px-2 shadow-lg backdrop-blur-md">
        {/* Taller than the line it draws, so it is easy to hit. */}
        <div
          role="slider"
          data-tip="seekVideo"
          tabIndex={0}
          aria-label={t.projects.seek}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            seekTo(e);
          }}
          onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && seekTo(e)}
          onKeyDown={onSeekKey}
          className="cursor-pointer touch-none rounded-full py-2.5 focus-ring"
        >
          <div className="h-1 overflow-hidden rounded-full bg-white/40">
            <div className="h-full origin-left bg-white" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
