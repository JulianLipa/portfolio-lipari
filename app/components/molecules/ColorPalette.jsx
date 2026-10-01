"use client";

import { useLanguage } from "../../i18n/LanguageContext";

// Palette rendered as live HTML swatches (no images). `palettes` is
// [{ title, colors: [{ name, role, value }] }]; `value` is any CSS color.
export default function ColorPalette({ palettes }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-6">
      <h3 className="titulo text-lg text-(--gris)">{t.projects.palette}</h3>
      {palettes.map((palette, i) => (
        <div key={palette.title ?? i} className="flex flex-col gap-3">
          {palette.title && (
            <h4 className="titulo text-base">{palette.title}</h4>
          )}
          <ul className="grid list-none grid-cols-2 gap-3 sm:grid-cols-3">
            {palette.colors.map((color) => (
              <li
                key={color.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-(--gris) bg-(--surface)"
              >
                <div
                  role="img"
                  aria-label={`${color.name} ${color.value}`}
                  className="h-16 w-full border-b border-(--gris)"
                  style={{ backgroundColor: color.value }}
                />
                <div className="txt flex flex-col gap-0.5 p-3">
                  <span className="font-semibold">{color.name}</span>
                  <span className="text-[.85em] text-(--gris)">
                    {color.role}
                  </span>
                  <code className="text-[.85em]">{color.value}</code>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
