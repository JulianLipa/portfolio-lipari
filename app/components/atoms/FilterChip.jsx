import Tooltip from "./Tooltip";
import TransitionText from "./TransitionText";
import { useLanguage } from "../../i18n/LanguageContext";

const PILL_RADIUS = 500;

export default function FilterChip({
  label,
  active,
  onClick,
  joinLeft = false,
  joinRight = false,
}) {
  const { t } = useLanguage();
  const borderRadius = `${joinLeft ? 0 : PILL_RADIUS}px ${
    joinRight ? 0 : PILL_RADIUS
  }px ${joinRight ? 0 : PILL_RADIUS}px ${joinLeft ? 0 : PILL_RADIUS}px`;

  const caption = active
    ? t.projects.removeFilter(label)
    : t.projects.filterBy(label);

  return (
    <Tooltip label={caption} className={`shrink-0 ${joinRight ? "mr-0" : "mr-2"}`}>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        style={{ borderRadius, borderLeftWidth: joinLeft ? 0 : undefined }}
        className={`txt border hover:cursor-pointer px-4 py-1.5 text-sm transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--negro) focus-visible:ring-offset-2 ${
          active
            ? "bg-(--gris) text-(--negro) border-(--negro)"
            : "bg-white text-(--negro) border-(--gris) hover:border-(--negro)"
        }`}
      >
        <TransitionText text={label} charDelay={20} />
      </button>
    </Tooltip>
  );
}
