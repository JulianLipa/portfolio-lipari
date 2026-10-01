// Splits text into user-perceived characters. Plain `split("")` / Array.from
// break accents typed as base + combining mark, flags (🇦🇷 = two code points)
// and ZWJ/skin-tone emoji (🙋🏻‍♂️) into separate pieces, so per-character
// animations must use this.
const segmenter =
  typeof Intl !== "undefined" && Intl.Segmenter
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

export const splitGraphemes = (text) =>
  segmenter
    ? Array.from(segmenter.segment(text.normalize("NFC")), (s) => s.segment)
    : Array.from(text.normalize("NFC"));
