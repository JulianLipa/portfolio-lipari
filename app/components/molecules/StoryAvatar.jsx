import Image from "next/image";
import { INSTAGRAM_URL } from "../../lib/socials";

// Instagram's "story loading" ring: dashes pop in around the circle while it
// turns, then close into the solid gradient underneath.
function StoryRing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="story-dashes">
      <defs>
        <linearGradient id="story-gradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff9a1f" />
          <stop offset="0.5" stopColor="#ff00d9" />
          <stop offset="1" stopColor="#6a00ff" />
        </linearGradient>
      </defs>
      {Array.from({ length: 16 }, (_, i) => (
        <circle
          key={i}
          cx="50"
          cy="50"
          r="48"
          pathLength="16"
          strokeDasharray="0.55 15.45"
          strokeDashoffset={-i}
          style={{ animationDelay: `${i * 55}ms` }}
        />
      ))}
    </svg>
  );
}

// Profile photo inside a stories-like ring. For now it always links to the
// Instagram profile; later `hasStory` / `href` can come from a live story.
export default function StoryAvatar({ label, small = false, intro = false, hasStory = true, href = INSTAGRAM_URL }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-tip="story"
      className={`relative block w-fit rounded-full p-[3px] focus-ring ${hasStory ? (intro ? "story-intro" : "story-ring") : "bg-(--gris)"}`}
    >
      {hasStory && intro && <StoryRing />}
      <span className="relative block rounded-full bg-(--bg) p-[3px]">
        <Image src="/profile/portrait.webp" alt="" width={96} height={96} priority className={`rounded-full object-cover ${small ? "h-10 w-10" : "h-20 w-20 sm:h-24 sm:w-24"}`} />
      </span>
    </a>
  );
}
