// Three bars that fold into an X when `open`.
const bar = {
  transformBox: "fill-box",
  transformOrigin: "center",
  transition:
    "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out",
};

export default function MenuIcon({ open = false }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="4"
        y1="7"
        x2="20"
        y2="7"
        style={{
          ...bar,
          transform: open ? "translateY(5px) rotate(45deg)" : "none",
        }}
      />
      <line
        x1="4"
        y1="12"
        x2="20"
        y2="12"
        style={{
          ...bar,
          opacity: open ? 0 : 1,
          transform: open ? "scaleX(0)" : "none",
        }}
      />
      <line
        x1="4"
        y1="17"
        x2="20"
        y2="17"
        style={{
          ...bar,
          transform: open ? "translateY(-5px) rotate(-45deg)" : "none",
        }}
      />
    </svg>
  );
}
