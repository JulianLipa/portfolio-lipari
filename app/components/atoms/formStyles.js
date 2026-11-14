// Shared class strings for form controls (ContactView, UI kit).
// Focus is drawn inside the control: the form lives in a scroller (overflow)
// that would clip an outer ring on the left/right edges.
export const fieldClass =
  "txt w-full rounded-xl border border-(--gris) bg-(--surface) px-4 py-2 outline-none transition-colors duration-300 sm:hover:border-(--negro) focus:border-(--negro) focus-ring-inset";

export const choiceChipClass =
  "roll-host txt block rounded-full border border-(--gris) bg-(--surface) px-4 py-1.5 text-sm transition-colors duration-300 sm:hover:border-(--negro) peer-checked:border-(--choice) peer-checked:bg-(--choice-bg) peer-checked:text-(--choice) peer-checked:hover:border-(--choice) peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-(--negro)";
