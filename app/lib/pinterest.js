export const BOARD_URL = "https://www.pinterest.com/julianLipari/portfolio/";
const RSS_URL = `${BOARD_URL.replace(/\/$/, "")}.rss`;

const decode = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

// The board's pins from its public RSS feed: [{ href, src, title }]. Refreshed
// at most once an hour; an empty list (feed down) makes the panel fall back to
// a link to the board.
export async function getPins() {
  try {
    const res = await fetch(RSS_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => {
        const link = item.match(/<link>(.*?)<\/link>/)?.[1];
        const img = decode(item).match(/<img src="([^"]+)"/)?.[1];
        const title = decode(
          item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "",
        ).trim();
        // The feed is third-party input: only Pinterest addresses get through.
        if (!/^https:\/\/([a-z]+\.)?pinterest\.com\//.test(link ?? "")) return null;
        if (!img?.startsWith("https://i.pinimg.com/")) return null;
        return {
          // Always the specific pin, on the main domain.
          href: link.replace(/^https:\/\/[a-z]{2}\.pinterest\.com/, "https://www.pinterest.com"),
          // 236px thumbnails are soft; 474px is the next size up.
          src: img.replace("/236x/", "/474x/"),
          title,
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}
