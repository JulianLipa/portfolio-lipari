import { useEffect, useRef } from "react";
import { isEmail, normalizeEmail } from "../../../lib/contact";

// A pause this long after a complete address counts as "finished writing it".
const EMAIL_PAUSE_MS = 2500;

// Keeps a typed address even if the brief is never sent. `name` is whatever is
// known so far; the returned `website` ref is the form's honeypot.
export function useLeadCapture(name) {
  const leads = useRef(new Set()); // addresses already saved as leads
  const emailDraft = useRef("");
  const emailTimer = useRef(null);
  const sent = useRef(false);
  const known = useRef(name);
  const website = useRef(null);

  const saveLead = (raw, leadName) => {
    clearTimeout(emailTimer.current);
    const email = normalizeEmail(raw);
    if (sent.current || !isEmail(email) || leads.current.has(email)) return;
    leads.current.add(email);
    fetch("/api/contact", {
      method: "POST",
      keepalive: true, // survives closing the tab
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "lead",
        name: leadName ?? known.current,
        email,
        website: website.current?.value,
      }),
    })
      .then((res) => {
        if (!res.ok) leads.current.delete(email);
      })
      .catch(() => leads.current.delete(email));
  };
  const saveLeadRef = useRef(saveLead);
  useEffect(() => {
    saveLeadRef.current = saveLead;
    known.current = name;
  });

  // Leaving (tab closed, app switched, navigation) with an address typed.
  useEffect(() => {
    const flush = () => saveLeadRef.current(emailDraft.current);
    const onHide = () => document.visibilityState === "hidden" && flush();
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onHide);
      clearTimeout(emailTimer.current);
      flush();
    };
  }, []);

  return {
    website,
    saveLead,
    // While typing: save once the address is complete and the person pauses.
    onEmailInput(value) {
      emailDraft.current = value;
      clearTimeout(emailTimer.current);
      if (isEmail(value))
        emailTimer.current = setTimeout(() => saveLeadRef.current(value), EMAIL_PAUSE_MS);
    },
    // The address was answered: save it right away.
    confirmEmail(email, leadName) {
      emailDraft.current = email;
      saveLead(email, leadName);
    },
    markSent() {
      sent.current = true;
    },
    cancelPending() {
      clearTimeout(emailTimer.current);
    },
  };
}
