"use client";

import { useState } from "react";
import CopyToggleIcon from "./CopyToggleIcon";
import Tooltip from "../atoms/Tooltip";
import { useLanguage } from "../../i18n/LanguageContext";

export default function EmailCopy({ email }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const borderColor = copied ? "border-green-600" : "border-(--gris)";
  const label = copied ? t.emailCopy.copiedLabel : t.emailCopy.copyLabel;

  return (
    <div className="flex">
      <div
        className={`py-1 px-2 border-l border-t border-b rounded-l-xl w-fit flex transition-colors duration-500 ease-in-out ${borderColor}`}
      >
        <p className="txt">{email}</p>
      </div>

      <Tooltip label={label}>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={label}
          className={`group py-1 px-2 bg-[#F3F3F3] border rounded-r-xl w-fit flex items-center cursor-pointer transition-colors duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--negro) focus-visible:ring-offset-2 ${borderColor} ${
            copied ? "" : "hover:border-(--negro)"
          }`}
        >
          <CopyToggleIcon copied={copied} />
        </button>
      </Tooltip>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t.emailCopy.liveMessage : ""}
      </span>
    </div>
  );
}
