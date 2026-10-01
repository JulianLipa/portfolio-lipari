"use client";

import { useEffect, useState } from "react";
import { baseMates } from "../../lib/cursorTime";
import { useLanguage } from "../../i18n/LanguageContext";

const dayKey = () => `mates-${new Date().toISOString().slice(0, 10)}`;

// "Mates today: N 🧉": starts from a plausible count for the hour and sneaks
// up one every minute or two while the page stays open. Stored per day.
export default function MateCounter() {
  const { t } = useLanguage();
  const [count, setCount] = useState(null);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    let value = baseMates();
    try {
      const stored = Number(window.localStorage.getItem(dayKey()));
      if (stored > value) value = stored;
    } catch {
      // ignore
    }
    setCount(value);

    let timer;
    const schedule = () => {
      timer = setTimeout(
        () => {
          if (document.visibilityState === "visible") {
            value += 1;
            try {
              window.localStorage.setItem(dayKey(), String(value));
            } catch {
              // ignore
            }
            setCount(value);
            setBump((b) => b + 1);
          }
          schedule();
        },
        60_000 + Math.random() * 60_000,
      );
    };
    schedule();
    return () => clearTimeout(timer);
  }, []);

  if (count === null) return null;

  return (
    <span data-cursor="mates" data-count={count}>
      {t.hero.mates}{" "}
      <span key={bump} className="animate-char-sweep inline-block">
        {count}
      </span>{" "}
      <span aria-hidden="true">🧉</span>
    </span>
  );
}
