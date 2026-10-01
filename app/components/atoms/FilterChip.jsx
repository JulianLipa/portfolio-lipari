import Tooltip from "./Tooltip";
import TransitionText from "./TransitionText";
import { useLanguage } from "../../i18n/LanguageContext";

const PILL_RADIUS = 500;
const BASE_PADDING_X = 16; // px-4
// Joining chips drops the 8px gap and the 1px left border; the joined chips
// grow by the same amount so the row keeps its total width.
const JOIN_EXTRA = 9;
const JOIN_EXTRA_RIGHT = Math.ceil(JOIN_EXTRA / 2);
const JOIN_EXTRA_LEFT = JOIN_EXTRA - JOIN_EXTRA_RIGHT;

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
    <Tooltip
      label={caption}
      className={`shrink-0 ${joinRight ? "mr-0" : "mr-2"}`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        style={{
          borderRadius,
          borderLeftWidth: joinLeft ? 0 : undefined,
          paddingLeft: BASE_PADDING_X + (joinLeft ? JOIN_EXTRA_LEFT : 0),
          paddingRight: BASE_PADDING_X + (joinRight ? JOIN_EXTRA_RIGHT : 0),
        }}
        className={`roll-host txt border sm:hover:cursor-pointer py-1.5 text-sm transition-[background-color,border-color,border-radius,color] duration-300 ease-out focus-ring ${
          active
            ? "bg-(--gris) text-(--negro) border-(--negro)"
            : "bg-(--surface) text-(--negro) border-(--gris) sm:hover:border-(--negro)"
        }`}
      >
        <TransitionText text={label} charDelay={30} />
      </button>
    </Tooltip>
  );
}
