"use client";

import { useEffect, useRef, useState } from "react";

// The text box while dictating: what was heard is typed out character by
// character, followed by three dots that never stop while it listens.
export function LiveDictation({ target, placeholder }) {
  const [shown, setShown] = useState(target);
  const boxRef = useRef(null);
  const goal = useRef(target);
  useEffect(() => {
    goal.current = target;
  });

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setInterval(() => {
      setShown((now) => {
        const next = goal.current;
        if (still || now === next) return next;
        // The recogniser may rewrite earlier words: back up to what still holds.
        let same = 0;
        while (same < now.length && now[same] === next[same]) same += 1;
        // Faster when far behind, so it never trails the voice.
        return next.slice(0, same + Math.max(1, Math.ceil((next.length - same) / 30)));
      });
    }, 25);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [shown]);

  return (
    <div ref={boxRef} aria-hidden="true" className="txt max-h-32 min-h-10 min-w-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words rounded-3xl border-2 border-(--azul) bg-(--surface) px-4 py-2">
      {shown || <span className="text-(--suave)">{placeholder}</span>}
      <span className="typing-dots">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

// Bars that move with the microphone's level.
export function LiveWave({ stream, paused }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!stream || paused) return;
    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 128;
    context.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const bars = ref.current.children;
    let frame;
    const draw = () => {
      analyser.getByteFrequencyData(data);
      for (let i = 0; i < bars.length; i++) bars[i].style.transform = `scaleY(${Math.max(0.1, data[i % 32] / 255)})`;
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      context.close();
      for (const bar of bars) bar.style.transform = "";
    };
  }, [stream, paused]);

  return (
    <div ref={ref} aria-hidden="true" className="flex h-8 min-w-0 flex-1 items-center gap-0.5">
      {Array.from({ length: 48 }, (_, i) => (
        <span key={i} className="h-full min-w-0 flex-1 scale-y-10 rounded-full bg-(--azul)" />
      ))}
    </div>
  );
}
