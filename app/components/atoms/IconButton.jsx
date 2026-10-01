import Tooltip from "./Tooltip";

export default function IconButton({
  children,
  onClick,
  disabled,
  active = false,
  label,
  "aria-expanded": ariaExpanded,
  "aria-controls": ariaControls,
}) {
  return (
    <Tooltip label={label}>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ease-out disabled:opacity-40 disabled:cursor-not-allowed sm:hover:bg-(--surface) focus-ring ${
          active ? "border-(--negro)" : "border-(--gris)"
        }`}
      >
        {children}
      </button>
    </Tooltip>
  );
}
