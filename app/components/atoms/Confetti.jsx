"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const COLORS = ["#16a34a", "#0000ff", "#f59e0b", "#ef4444", "#ec4899", "#06b6d4"];
const COUNT = 160;
const DURATION = 3500;

// Full-screen confetti burst. Re-fires whenever `fire` changes to a new truthy
// value; skipped entirely under prefers-reduced-motion.
export default function Confetti({ fire }) {
  const canvasRef = useRef(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!fire || !mounted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const pieces = Array.from({ length: COUNT }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const speed = 8 + Math.random() * 10;
      return {
        x: w / 2,
        y: h * 0.6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    });

    const start = performance.now();
    let raf;
    const tick = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, w, h);
      const alpha = Math.max(0, 1 - Math.max(0, elapsed - 2500) / 1000);
      ctx.globalAlpha = alpha;
      for (const p of pieces) {
        p.vy += 0.3;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }
      if (elapsed < DURATION) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, w, h);
    };
  }, [fire, mounted]);

  // Portal to <body>: the page-enter animation leaves a transform on ancestors,
  // which would otherwise become the containing block of this fixed canvas.
  if (!mounted) return null;
  return createPortal(
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-200 h-full w-full"
    />,
    document.body,
  );
}
