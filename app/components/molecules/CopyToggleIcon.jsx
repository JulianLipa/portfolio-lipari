"use client";

import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageContext";
import CheckIcon from "../atoms/CheckIcon";

export default function CopyToggleIcon({ copied }) {
  const { t } = useLanguage();
  return (
    <span className="relative h-[18px] w-[18px] inline-block transition-transform duration-300 ease-in-out sm:group-hover:scale-105">
      <Image
        src="/icons/ui/copy.svg"
        alt={t.emailCopy.iconAlt}
        width={18}
        height={18}
        style={{ width: 18, height: 18 }}
        className={`copy-icon absolute inset-0 transition-all duration-300 ease-in-out ${
          copied ? "opacity-0 scale-75" : "opacity-100 scale-100"
        }`}
      />
      <CheckIcon
        className={`absolute inset-0 h-full w-full text-green-600 transition-all duration-300 ease-in-out ${
          copied ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
      />
    </span>
  );
}
