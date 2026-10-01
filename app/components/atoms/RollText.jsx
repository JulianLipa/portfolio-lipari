// Slot-machine hover: each character slides up and out while a copy of it
// slides in from below. Add the `roll-host` class to the hovered element
// (button, link, card) so hover anywhere on it triggers the roll.
import { splitGraphemes } from "../../lib/graphemes";

export default function RollText({ text, charDelay = 30, className = "" }) {
  const words = text.split(" ");
  let index = 0;

  return (
    <span className={`inline ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi}>
            <span className="inline-block whitespace-nowrap">
              {splitGraphemes(word).map((char, ci) => {
                const delay = index++ * charDelay;
                return (
                  <span key={ci} className="roll-char">
                    <span
                      className="roll-char-inner"
                      style={{ transitionDelay: `${delay}ms` }}
                      data-char={char}
                    >
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
            {wi < words.length - 1 ? (index++, " ") : null}
          </span>
        ))}
      </span>
    </span>
  );
}
