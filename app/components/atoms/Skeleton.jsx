// A single placeholder block: size it with Tailwind (`h-4 w-2/3`).
export default function Skeleton({ className = "" }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}
