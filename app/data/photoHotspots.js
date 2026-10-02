// Interactive spots on /public/profile/portrait.webp for the cursor tag, in the
// image's own 2000×1125 space (any uniform scale of it works). First match
// wins, so keep the smaller spots first. Each `key` needs copy in
// translations `cursor` under `photo-<key>`.
export const PHOTO_SIZE = { width: 2000, height: 1125 };

export const PHOTO_HOTSPOTS = [
  { key: "mate", x: 1465, y: 705, r: 115 },
  { key: "laptop", x: 1265, y: 650, r: 150 },
  { key: "screen", x: 1320, y: 410, r: 235 },
  { key: "cap", x: 915, y: 265, r: 110 },
  { key: "hoodie", x: 950, y: 860, r: 340 },
];

// Maps a pointer position inside an `object-cover` image box to a hotspot key.
export function photoHotspotAt(rect, clientX, clientY) {
  const scale = Math.max(
    rect.width / PHOTO_SIZE.width,
    rect.height / PHOTO_SIZE.height,
  );
  const offsetX = (rect.width - PHOTO_SIZE.width * scale) / 2;
  const offsetY = (rect.height - PHOTO_SIZE.height * scale) / 2;
  const x = (clientX - rect.left - offsetX) / scale;
  const y = (clientY - rect.top - offsetY) / scale;
  return (
    PHOTO_HOTSPOTS.find((h) => Math.hypot(x - h.x, y - h.y) <= h.r)?.key ?? null
  );
}
