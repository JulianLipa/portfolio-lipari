"use client";

import { useEffect, useRef, useState } from "react";
import CopyToggleIcon from "./CopyToggleIcon";
import Tooltip from "../atoms/Tooltip";
import { useLanguage } from "../../i18n/LanguageContext";

export default function EmailCopy({ email }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    // Restart the timer on repeated clicks instead of stacking them.
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setFailed(false);
      setCopied(true);
      window.dispatchEvent(
        new CustomEvent("cursortag:say", { detail: { key: "copied" } }),
      );
    } catch {
      // Blocked clipboard (permissions, insecure context): say so.
      setCopied(false);
      setFailed(true);
    }
    timer.current = setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2500);
  };

  const borderColor = copied
    ? "border-green-600"
    : failed
      ? "border-(--error)"
      : "border-(--gris)";
  const label = copied
    ? t.emailCopy.copiedLabel
    : failed
      ? t.emailCopy.failedLabel
      : t.emailCopy.copyLabel;

  return (
    // The outer box is the container the text measures itself against (a
    // container query needs a definite width, so it can't be the fit-content one).
    // Mobile: the bar takes the full width and the address scales to fill it,
    // whatever that width is (.email-fit). Desktop: the bar is as wide as its
    // content, with the same 16px type as the buttons.
    <div className="w-full max-sm:@container sm:w-auto">
    <div className="flex h-10 w-full sm:w-fit">
      <div
        className={`flex min-w-0 flex-1 items-center overflow-hidden border-l border-t border-b rounded-l-full pl-4 pr-2 transition-colors duration-500 ease-in-out sm:flex-none ${borderColor}`}
      >
        <p className="email-fit txt whitespace-nowrap leading-tight">
          {email}
        </p>
      </div>

      <Tooltip label={label} className="shrink-0">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={label}
          className={`group bg-(--surface-muted) border rounded-r-full pl-3 pr-4 flex shrink-0 items-center cursor-pointer transition-colors duration-500 ease-in-out focus-ring ${borderColor} ${
            copied || failed ? "" : "sm:hover:border-(--negro)"
          }`}
        >
          <CopyToggleIcon copied={copied} />
        </button>
      </Tooltip>

      <span role="status" aria-live="polite" className="sr-only">
        {copied
          ? t.emailCopy.liveMessage
          : failed
            ? t.emailCopy.failedMessage
            : ""}
      </span>
    </div>
    </div>
  );
}
