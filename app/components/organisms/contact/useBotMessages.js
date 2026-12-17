import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./utils";

// The conversation: what has been said and what Julián still has to "type".
export function useBotMessages(lang, greeting) {
  const [messages, setMessages] = useState([]);
  // Bot messages waiting to be "typed"; while it is not empty Julián is typing.
  const [outbox, setOutbox] = useState(() => greeting);
  const nextId = useRef(0);

  const message = (from, text) => ({
    id: nextId.current++,
    from,
    text,
    time: new Intl.DateTimeFormat(lang === "es" ? "es-AR" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date()),
  });

  // Delivers the next bot message after a short "typing" pause.
  useEffect(() => {
    if (!outbox.length) return;
    const delay = prefersReducedMotion()
      ? 120
      : Math.min(1400, 400 + outbox[0].length * 10);
    const timer = setTimeout(() => {
      const next = message("bot", outbox[0]);
      setMessages((m) => [...m, next]);
      setOutbox((o) => o.slice(1));
    }, delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outbox]);

  return {
    messages,
    waiting: outbox.length > 0,
    say: (...texts) => setOutbox((o) => [...o, ...texts]),
    // Adds the visitor's message; `extra` carries a photo, for example.
    addMine(text, extra) {
      const mine = { ...message("me", text), ...extra };
      setMessages((m) => [...m, mine]);
    },
    removeByFile: (fileId) => setMessages((m) => m.filter((x) => x.fileId !== fileId)),
  };
}
