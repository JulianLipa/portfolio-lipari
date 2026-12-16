// A single placeholder block: size it with Tailwind (`h-4 w-2/3`) or `style`.
export default function Skeleton({ className = "", style }) {
  return <div aria-hidden="true" style={style} className={`skeleton ${className}`} />;
}
