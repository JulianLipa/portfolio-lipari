"use client";

import { useEffect, useRef, useState } from "react";
import { splitGraphemes } from "../../lib/graphemes";

export default function TransitionText({
  text,
  as: Component = "span",
  className = "",
  charDelay = 15,
  ...rest
}) {
  const [displayText, setDisplayText] = useState(text);
  const [animKey, setAnimKey] = useState(0);
  const prevText = useRef(text);

  useEffect(() => {
    if (text === prevText.current) return;
    prevText.current = text;
    setDisplayText(text);
    setAnimKey((k) => k + 1);
  }, [text]);

  const words = displayText.split(" ");
  let charIndex = 0;

  return (
    <Component className={className} aria-label={displayText} {...rest}>
      <span aria-hidden="true" key={animKey} className="inline">
        {words.map((word, wi) => {
          const wordSpan = (
            <span key={wi} className="inline-block whitespace-nowrap">
              {splitGraphemes(word).map((char, ci) => {
                const delay = charIndex * charDelay;
                charIndex += 1;
                return (
                  <span
                    key={ci}
                    className={`inline-block ${
                      animKey > 0 ? "animate-char-sweep" : ""
                    }`}
                    style={
                      animKey > 0 ? { animationDelay: `${delay}ms` } : undefined
                    }
                  >
                    <span className="roll-char">
                      <span
                        className="roll-char-inner"
                        style={{ transitionDelay: `${delay}ms` }}
                        data-char={char}
                      >
                        {char}
                      </span>
                    </span>
                  </span>
                );
              })}
            </span>
          );
          charIndex += 1; // account for the space after this word
          return (
            <span key={`w-${wi}`}>
              {wordSpan}
              {wi < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    </Component>
  );
}
