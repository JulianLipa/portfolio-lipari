import Tooltip from "./Tooltip";

export default function IconButton({
  children,
  onClick,
  disabled,
  active = false,
  label,
}) {
  return (
    <Tooltip label={label}>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ease-out disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--negro) focus-visible:ring-offset-2 ${
          active ? "border-black" : "border-(--gris)"
        }`}
      >
        {children}
      </button>
    </Tooltip>
  );
}
