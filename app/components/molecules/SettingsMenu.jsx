"use client";

import { useEffect, useRef, useState } from "react";
import Collapse from "../atoms/Collapse";
import IconButton from "../atoms/IconButton";
import GearIcon from "../atoms/GearIcon";
import CloseIcon from "../atoms/CloseIcon";
import ThemeSwitcher from "../atoms/ThemeSwitcher";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import { useLanguage } from "../../i18n/LanguageContext";
import { useCursorTagSetting } from "../../prefs/CursorTagContext";

// Footer of the intro panel: a gear that unfolds dark mode, language and the
// pointer label (CursorTag) switch.
export default function SettingsMenu() {
  const { t } = useLanguage();
  const { enabled, setEnabled } = useCursorTagSetting();
  const [open, setOpen] = useState(false);
  // Turning the label off is delayed so it can say goodbye first.
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef(null);
  const checked = enabled && !leaving;

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  const toggleCursorTag = () => {
    if (!enabled) return setEnabled(true);
    if (leaving) return;
    setLeaving(true);
    window.dispatchEvent(
      new CustomEvent("cursortag:say", { detail: { key: "farewell" } }),
    );
    leaveTimer.current = setTimeout(() => {
      setEnabled(false);
      setLeaving(false);
    }, 1600);
  };
  const s = t.settings;

  return (
    <div className="flex flex-col gap-3">
      <Collapse open={open}>
        <div
          id="settings-panel"
          role="group"
          aria-label={s.title}
          className="flex flex-col gap-3 rounded-2xl border border-(--gris) p-4"
        >
          <div className="txt flex items-center justify-between gap-3">
            <span>{s.theme}</span>
            <ThemeSwitcher />
          </div>
          <div className="txt flex items-center justify-between gap-3">
            <span>{s.language}</span>
            <LanguageSwitcher />
          </div>
          <div className="txt flex items-center justify-between gap-3">
            <span id="cursor-tag-label">{s.cursorTag}</span>
            <button
              type="button"
              role="switch"
              aria-checked={checked}
              aria-labelledby="cursor-tag-label"
              data-cursor="switch"
              onClick={toggleCursorTag}
              className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full border transition-colors duration-300 focus-ring ${
                checked
                  ? "border-[#0445af] bg-[#0445af]"
                  : "border-(--gris) bg-(--surface-muted)"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full bg-white shadow transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  checked ? "translate-x-5" : "translate-x-0"
                }`}
              />
              <span className="sr-only">{checked ? s.on : s.off}</span>
            </button>
          </div>
        </div>
      </Collapse>

      <div className="flex">
        <IconButton
          label={open ? s.close : s.open}
          onClick={() => setOpen((o) => !o)}
          active={open}
          aria-expanded={open}
          aria-controls="settings-panel"
        >
          {open ? <CloseIcon /> : <GearIcon />}
        </IconButton>
      </div>
    </div>
  );
}
