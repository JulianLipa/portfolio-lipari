import Skeleton from "../atoms/Skeleton";

// Universal loading layout. Pass `preset` (a ready-made page) or `panels`
// (arrays of block names); every panel is a `.panel` made of blocks:
//   "title"   heading line          "text" / "text:4"  paragraph (n lines)
//   "image"   16:9 image            "chips"            row of filter chips
//   "cards:2" n card tiles          "tags"             short subtitle line
// Server-friendly (no hooks, no i18n) so it can back any `loading.js`.
const PRESETS = {
  home: [["chips", "title", "text:2", "tags"], ["title", "chips", "cards:2"]],
  project: [["image", "title", "tags", "text:4", "text:3"]],
  page: [["title", "text:3", "cards:2"]],
};

const block = (spec, key) => {
  const [name, n] = spec.split(":");
  const count = Number(n) || (name === "text" ? 3 : 1);
  switch (name) {
    case "title":
      return <Skeleton key={key} className="h-8 w-2/3" />;
    case "tags":
      return <Skeleton key={key} className="h-4 w-1/2" />;
    case "image":
      return <Skeleton key={key} className="aspect-video w-full rounded-2xl" />;
    case "chips":
      return (
        <div key={key} className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-8 w-20 rounded-full" />
          ))}
        </div>
      );
    case "cards":
      return (
        <div key={key} className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: count }, (_, i) => (
            <Skeleton key={i} className="aspect-[4/3] w-full rounded-2xl" />
          ))}
        </div>
      );
    default:
      return (
        <div key={key} className="flex flex-col gap-2">
          {Array.from({ length: count }, (_, i) => (
            <Skeleton
              key={i}
              className={`h-4 ${i === count - 1 && count > 1 ? "w-3/5" : "w-full"}`}
            />
          ))}
        </div>
      );
  }
};

export default function SkeletonLayout({ preset = "page", panels }) {
  const list = panels ?? PRESETS[preset] ?? PRESETS.page;
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading"
      className="flex w-full flex-col gap-8"
    >
      {list.map((blocks, p) => (
        <div key={p} className="panel flex flex-col gap-4">
          {blocks.map((spec, i) => block(spec, i))}
        </div>
      ))}
    </div>
  );
}
