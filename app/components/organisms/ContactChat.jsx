"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import CheckIcon from "../atoms/CheckIcon";
import Confetti from "../atoms/Confetti";
import Link from "next/link";
import RollText from "../atoms/RollText";
import { fieldClass } from "../atoms/formStyles";
import {
  BUDGETS,
  MAX_ATTACHMENT_CHARS,
  MAX_DESCRIPTION,
  MAX_EMAIL,
  MAX_FILES,
  MAX_LINKS,
  MAX_NAME,
  MIN_DESCRIPTION,
  isEmail,
  normalizeLink,
  validateContact,
} from "../../lib/contact";
import { prepareAudio, prepareImage } from "../../lib/attachments";
import { useVoiceNote } from "../../lib/useVoiceNote";
import { ClipIcon, ImageIcon, LinkIcon, PlaneIcon, WaveIcon, CameraIcon, SendIcon, MicIcon } from "../atoms/ChatIcons";
import StoryAvatar from "../molecules/StoryAvatar";
import SelfieCamera from "../molecules/SelfieCamera";
import VoiceMessage from "../molecules/VoiceMessage";
import { LiveDictation, LiveWave } from "../molecules/LiveDictation";
import SocialButtons from "../molecules/SocialButtons";
import ProjectTile from "../molecules/ProjectTile";
import { getProyectos } from "../../data/proyectos";
import { useLanguage } from "../../i18n/LanguageContext";

// The contact page as a conversation: the "bot" (Julián) asks one thing at a
// time, with a typing indicator and the delivery time on every message, and the
// answers fill the same brief the old form sent to /api/contact (same shared
// validation, same honeypot). Order of the questions:
const STEPS = ["name", "email", "description", "budget"];
// Steps answered by writing; the rest are answered with quick-reply buttons.
const WRITTEN = ["name", "email", "description"];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const reply =
  "roll-host txt inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-4 py-2 focus-ring max-sm:min-h-12 max-sm:font-medium sm:transition-colors sm:duration-300";
const replySecondary = `${reply} border-(--gris) bg-(--surface) sm:hover:border-(--negro)`;
const replyPrimary = `${reply} border-(--negro) bg-(--negro) text-(--surface)`;
const replyIcon = `${replySecondary} gap-2`;
const barButton =
  "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--azul) sm:hover:text-(--azul)";
// A pause this long after a complete address counts as "finished writing it".
const EMAIL_PAUSE_MS = 2500;

// The paper plane leaves the button and flies off the screen.
function flyPlane(from) {
  if (!from || prefersReducedMotion()) return;
  const r = from.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "flying-plane";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML =
    '<svg viewBox="0 0 24 24" width="44" height="44" fill="#16a34a" stroke="#fff" stroke-width="1" stroke-linejoin="round"><path d="M22 2 15 22l-4-9-9-4Z"/><path d="M22 2 11 13" fill="none"/></svg>';
  el.style.left = `${r.left + r.width / 2 - 22}px`;
  el.style.top = `${r.top + r.height / 2 - 22}px`;
  document.body.appendChild(el);
  const x = window.innerWidth - r.left + 120;
  const y = -(r.top + 160);
  el.animate(
    [
      { transform: "translate(0,0) rotate(0deg) scale(1)" },
      { transform: `translate(-40px, 24px) rotate(-18deg) scale(1.15)`, offset: 0.18 },
      { transform: `translate(${x}px, ${y}px) rotate(6deg) scale(1.4)` },
    ],
    { duration: 1300, easing: "cubic-bezier(.5,-0.1,.7,1)", fill: "forwards" },
  ).onfinish = () => el.remove();
  setTimeout(() => el.remove(), 2000);
}

function Bubble({ from, text, image, time, deliveredLabel, removeLabel, onRemove }) {
  const mine = from === "me";
  return (
    <li className={`animate-page-enter flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex max-w-[85%] flex-col gap-1 rounded-2xl px-4 py-2 ${
          mine
            ? "rounded-br-md bg-(--negro) text-(--surface)"
            : "rounded-bl-md bg-(--surface-muted)"
        }`}
      >
        {image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" className="-mx-2 max-h-60 min-w-40 rounded-xl object-cover" />
            {onRemove && (
              <button type="button" onClick={onRemove} className="txt cursor-pointer self-start rounded-sm text-xs underline focus-ring">
                {removeLabel}
              </button>
            )}
          </>
        ) : (
          <p className="txt whitespace-pre-wrap break-words">{text}</p>
        )}
        <p
          className={`txt flex items-center justify-end gap-1 text-xs ${
            mine ? "opacity-70" : "text-(--suave)"
          }`}
        >
          <time>{time}</time>
          {mine && (
            <>
              {/* Double check: delivered. */}
              <span aria-hidden="true" className="flex -space-x-2">
                <CheckIcon className="h-3 w-3" />
                <CheckIcon className="h-3 w-3" />
              </span>
              <span className="sr-only">{deliveredLabel}</span>
            </>
          )}
        </p>
      </div>
    </li>
  );
}

function RecorderIcon({ d }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

// "juan punto perez arroba mail punto com" → juan.perez@mail.com
const spokenEmail = (text) =>
  text
    .toLowerCase()
    .replace(/\s*\b(arroba|at)\b\s*/g, "@")
    .replace(/\s*\b(guion bajo|guión bajo|underscore)\b\s*/g, "_")
    .replace(/\s*\b(guion|guión|dash)\b\s*/g, "-")
    .replace(/\s*\b(punto|dot)\b\s*/g, ".")
    .replace(/\s+/g, "")
    .replace(/\.$/, "");

export default function ContactChat() {
  const { t, lang, localize } = useLanguage();
  const c = t.contact;
  const chat = c.chat;

  const [messages, setMessages] = useState([]);
  // Bot messages waiting to be "typed"; while it is not empty Julián is typing.
  const [outbox, setOutbox] = useState(() => chat.greeting);
  const [step, setStep] = useState("name");
  const [data, setData] = useState({});
  const [editing, setEditing] = useState(false);
  const [draftLength, setDraftLength] = useState(0);

  const [files, setFiles] = useState([]); // { id, name, type, content, url }
  const [links, setLinks] = useState([]);
  const [linkOpen, setLinkOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(0);

  const fileRef = useRef(null);
  const linkRef = useRef(null);
  const sendRef = useRef(null);
  const filesRef = useRef([]);
  const leads = useRef(new Set()); // addresses already saved as leads
  const emailDraft = useRef("");
  const emailTimer = useRef(null);
  const sent = useRef(false);
  const known = useRef({});

  const logRef = useRef(null);
  const inputRef = useRef(null);
  const websiteRef = useRef(null);
  const nextId = useRef(0);
  // Focus follows the conversation only once the person has started it, so
  // opening the page never pops up the phone keyboard.
  const started = useRef(false);

  const typing = outbox.length > 0 || step === "sending";
  const waiting = outbox.length > 0;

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

  // The latest message (or the typing dots) stays in view.
  useEffect(() => {
    const el = logRef.current;
    el?.scrollTo({
      top: el.scrollHeight,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [messages.length, typing, step]);

  useEffect(() => {
    if (started.current && !waiting)
      inputRef.current?.focus({ preventScroll: true });
  }, [step, waiting]);

  // --- Incomplete contact: keep the address even if the brief is never sent.
  const saveLead = (raw) => {
    clearTimeout(emailTimer.current);
    const email = String(raw ?? "").trim().toLowerCase();
    if (sent.current || !isEmail(email) || leads.current.has(email)) return;
    leads.current.add(email);
    fetch("/api/contact", {
      method: "POST",
      keepalive: true, // survives closing the tab
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "lead",
        name: known.current.name,
        email,
        website: websiteRef.current?.value,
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
    known.current = data;
    filesRef.current = files;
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
      filesRef.current.forEach((f) => URL.revokeObjectURL(f.url));
    };
  }, []);

  const onEmailChange = (e) => {
    const value = e.target.value;
    emailDraft.current = value;
    clearTimeout(emailTimer.current);
    if (isEmail(value))
      emailTimer.current = setTimeout(() => saveLeadRef.current(value), EMAIL_PAUSE_MS);
  };

  // --- Attachments
  const roomFor = (list, content) =>
    list.length < MAX_FILES &&
    list.reduce((n, f) => n + f.content.length, content.length) <= MAX_ATTACHMENT_CHARS;

  const addFile = (file, blob) => {
    if (!roomFor(filesRef.current, file.content)) {
      setNotice(chat.tooBig(MAX_FILES));
      return false;
    }
    const item = { ...file, blob, id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`, url: URL.createObjectURL(blob) };
    filesRef.current = [...filesRef.current, item];
    setFiles(filesRef.current);
    return item;
  };

  const removeFile = (id) => {
    const gone = filesRef.current.find((f) => f.id === id);
    if (gone) URL.revokeObjectURL(gone.url);
    filesRef.current = filesRef.current.filter((f) => f.id !== id);
    setFiles(filesRef.current);
    setMessages((m) => m.filter((x) => x.fileId !== id));
    setNotice("");
  };

  const addImages = async (list) => {
    setNotice("");
    const images = [...list].filter((f) => f.type.startsWith("image/"));
    if (images.length < list.length) setNotice(chat.onlyImages);
    setBusy((n) => n + 1);
    let shown = 0;
    for (const image of images) {
      try {
        const file = await prepareImage(image);
        const item = addFile(file, image);
        if (!item) break;
        // The photo goes into the conversation as a message of its own.
        started.current = true;
        const mine = { ...message("me", ""), image: item.url, fileId: item.id };
        setMessages((m) => [...m, mine]);
        shown += 1;
      } catch {
        setNotice(chat.badImage);
      }
    }
    setBusy((n) => n - 1);
    if (shown && chat.afterPhoto[step]) say(chat.afterPhoto[step]);
  };

  const addLink = (raw) => {
    const url = normalizeLink(raw);
    if (!url) return setNotice(chat.badLink);
    if (links.length >= MAX_LINKS) return setNotice(chat.maxLinks(MAX_LINKS));
    setNotice("");
    if (!links.includes(url)) setLinks([...links, url]);
    setLinkOpen(false);
  };

  // "Send" on the recorder: submit once the audio is attached.
  const sendVoice = useRef(false);
  const [dictation, setDictation] = useState("");
  const [selfieOpen, setSelfieOpen] = useState(false);
  const voice = useVoiceNote({
    lang,
    read: () => inputRef.current?.value ?? "",
    write: (value) => {
      const box = inputRef.current;
      if (!box) return;
      box.value = (box.type === "email" ? spokenEmail(value) : value).slice(0, box.maxLength > 0 ? box.maxLength : MAX_DESCRIPTION);
      box.scrollTop = box.scrollHeight;
      setDraftLength(box.value.trim().length);
      setDictation(box.value);
    },
    onError: (kind) => setNotice(chat.micError[kind]),
    onDone: async (blob, { dictated, send, seconds }) => {
      // Name and email are only dictated; the audio itself goes with the project.
      if (inputRef.current?.tagName !== "TEXTAREA") {
        if (send) sendVoice.current = true;
        else setNotice(dictated ? chat.dictated : chat.micError.unsupported);
        return;
      }
      setBusy((n) => n + 1);
      try {
        if (addFile({ ...(await prepareAudio(blob)), seconds }, blob)) {
          setNotice(dictated ? chat.transcribed : chat.noTranscript);
          if (send) sendVoice.current = true;
        }
      } catch {
        setNotice(chat.micError.unsupported);
      }
      setBusy((n) => n - 1);
    },
  });
  useEffect(() => {
    // While the bot is typing a submit is ignored: wait for it.
    if (!sendVoice.current || busy || voice.recording || waiting) return;
    sendVoice.current = false;
    inputRef.current?.form?.requestSubmit();
  }, [busy, voice.recording, waiting]);
  const startVoice = () => {
    setDictation(inputRef.current?.value ?? "");
    return voice.start();
  };
  const hasAudio = files.some((f) => f.type.startsWith("audio/"));

  // The microphone, as in WhatsApp: hold to record and let go to pause, hold
  // again to carry on. A quick tap records hands-free.
  const press = useRef(null);
  const micDown = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const h = { at: Date.now(), released: false, toggles: voice.recording && !voice.paused };
    press.current = h;
    if (!voice.recording)
      startVoice().then(() => {
        if (h.released) voice.pause();
      });
    else if (voice.paused) voice.resume();
  };
  const micUp = () => {
    const h = press.current;
    if (!h) return;
    press.current = null;
    const held = Date.now() - h.at > 400;
    if (held) h.released = true;
    if (held || h.toggles) voice.pause();
  };
  // Keyboard (no pointer): the same button starts, pauses and resumes.
  const micKey = (e) => {
    if (e.detail !== 0) return;
    if (!voice.recording) startVoice();
    else if (voice.paused) voice.resume();
    else voice.pause();
  };

  const say = (...texts) => setOutbox((o) => [...o, ...texts]);
  const sayMine = (text) => {
    started.current = true;
    const mine = message("me", text);
    setMessages((m) => [...m, mine]);
  };

  const question = (field, known) => {
    const ask = chat.ask[field];
    return typeof ask === "function" ? ask(known.name?.split(" ")[0] ?? "") : ask;
  };

  const summary = (d) =>
    [
      chat.summary,
      ...STEPS.map((f) => `• ${chat.labels[f]}: ${d[f] || chat.audioOnly}`),
      // Voice notes go along without being listed.
      ...(filesRef.current.some((f) => !f.type.startsWith("audio/"))
        ? [`• ${chat.labels.files}: ${filesRef.current.filter((f) => !f.type.startsWith("audio/")).map((f) => f.name).join(", ")}`]
        : []),
      ...(links.length ? [`• ${chat.labels.links}: ${links.join(", ")}`] : []),
    ].join("\n");

  // One answer: validate it with the same rules as the server, then ask the
  // next missing thing (or show the summary).
  const answer = (field, raw) => {
    const audio = filesRef.current.some((f) => f.type.startsWith("audio/"));
    const { values, invalid } = validateContact({ ...data, [field]: raw }, { hasAudio: audio });
    sayMine(field === "budget" ? raw : values[field] || raw || chat.audioSent);
    if (invalid.includes(field)) {
      say(c.errors[field]);
      // The text goes back to the box: nobody should retype it.
      if (inputRef.current && field !== "budget") inputRef.current.value = raw;
      return;
    }
    if (field === "email") {
      emailDraft.current = values.email;
      saveLead(values.email);
      known.current = { ...data, email: values.email };
    }
    setNotice("");
    setLinkOpen(false);
    const next = { ...data, [field]: values[field] };
    setData(next);
    setDraftLength(0);
    // An audio-only description is empty on purpose: it is not "missing".
    const missing = editing ? null : STEPS.find((f) => next[f] === undefined);
    if (missing) {
      setStep(missing);
      say(question(missing, next), ...(missing === "description" ? [chat.canDo] : []));
    } else {
      setEditing(false);
      setStep("confirm");
      say(summary(next), chat.confirm);
    }
  };

  const send = async (label) => {
    flyPlane(sendRef.current);
    clearTimeout(emailTimer.current);
    sayMine(label);
    setStep("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        signal: AbortSignal.timeout(30_000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          links,
          files: filesRef.current.map(({ name, type, content }) => ({ name, type, content })),
          website: websiteRef.current?.value,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      sent.current = true;
      setStep("done");
      say(c.sent, chat.meanwhile);
    } catch (error) {
      setStep("failed");
      say(!navigator.onLine ? chat.offline : error.message === "429" ? chat.rateLimited : error.message === "413" ? chat.tooBig(MAX_FILES) : c.error);
    }
  };

  const edit = () => {
    sayMine(chat.edit);
    setStep("edit");
    say(chat.which);
  };

  const editField = (field) => {
    sayMine(chat.labels[field]);
    setEditing(true);
    if (field === "description") setDraftLength(data.description?.length ?? 0);
    setStep(field);
    say(question(field, data));
  };

  // Until React is listening, a submit would reload the page: keep Send off.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const submit = (e) => {
    e.preventDefault();
    // A recording on pause: sending finishes it and sends it.
    if (voice.paused) return voice.stop({ send: true });
    const value = inputRef.current?.value.trim() ?? "";
    if (waiting || voice.recording || busy) return;
    if (!value && !(step === "description" && hasAudio)) return;
    inputRef.current.value = "";
    answer(step, value);
  };

  // Enter sends; Shift+Enter breaks the line in the long answer. While an IME
  // is composing (keyCode 229 covers older Safari) Enter only confirms it.
  const onKeyDown = (e) => {
    if (e.key !== "Enter" || e.shiftKey) return;
    e.preventDefault();
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    e.currentTarget.form.requestSubmit();
  };

  const written = WRITTEN.includes(step);
  // Once sent, the chat stops being a fixed-height box and the page flows on.
  const finished = step === "done" && !waiting;
  const showMic = voice.recording || !(draftLength > 0 || (step === "description" && hasAudio));
  const actions = (
    <>
      <button type="button" onClick={voice.recording ? () => voice.stop() : startVoice} data-tip={voice.recording ? "stop" : step === "description" ? "record" : "dictate"} className={replyIcon}>
        <WaveIcon />
        <RollText text={voice.recording ? chat.stopAudio : step === "description" ? chat.sendAudio : chat.dictate} />
      </button>
      <button type="button" onClick={() => fileRef.current?.click()} data-tip="images" className={replyIcon}>
        <ImageIcon />
        <RollText text={chat.addImages} />
      </button>
      <button type="button" onClick={() => setSelfieOpen(true)} data-tip="selfie" className={replyIcon}>
        <CameraIcon />
        <RollText text={chat.selfie} />
      </button>
      <button type="button" onClick={() => setLinkOpen(true)} data-tip="link" className={replyIcon}>
        <LinkIcon />
        <RollText text={chat.addLink} />
      </button>
    </>
  );

  const bannerRef = useRef(null);
  useEffect(() => {
    if (finished)
      bannerRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }, [finished]);

  const fieldProps = {
    id: "chat-input",
    onKeyDown,
    enterKeyHint: "send",
    className: `${fieldClass} min-h-10 flex-1 rounded-3xl`,
  };

  return (
    <>
    <section
      data-cursor="form"
      aria-label={chat.ariaLabel}
      // Fills the page: the whole screen on mobile, the card on desktop.
      className={`flex flex-col gap-4 ${finished ? "" : "h-[calc(100dvh-9rem)] min-h-96 max-sm:h-[calc(100dvh-10.5rem)]"}`}
      onPaste={(e) => {
        if (WRITTEN.includes(step) && e.clipboardData.files.length) {
          e.preventDefault();
          addImages(e.clipboardData.files);
        }
      }}
      onDragOver={(e) => WRITTEN.includes(step) && e.preventDefault()}
      onDrop={(e) => {
        if (!WRITTEN.includes(step)) return;
        e.preventDefault();
        addImages(e.dataTransfer.files);
      }}
    >
      <Confetti fire={step === "done"} />
      <header className="flex shrink-0 items-center gap-3">
        <StoryAvatar small label={t.home.profileLabel} />
        <div className="min-w-0">
          <h1 className="titulo text-xl leading-tight sm:text-2xl">{c.heading}</h1>
          <p className="txt text-sm text-(--suave)">
            {typing ? chat.typing : chat.status}
          </p>
        </div>
      </header>

      <noscript>
        <a className="txt underline" href="mailto:julianlipari1@gmail.com">
          julianlipari1@gmail.com
        </a>
      </noscript>

      <div
        ref={logRef}
        role="log"
        aria-label={chat.logLabel}
        tabIndex={0}
        className={`flex flex-col no-scrollbar focus-ring focus-ring-inset ${finished ? "" : "min-h-0 flex-1 overflow-y-auto overscroll-contain"}`}
      >
        {/* mt-auto: a short conversation sits at the bottom, next to the box. */}
        <ul className="mt-auto flex list-none flex-col gap-2">
          <li className="txt self-center text-xs text-(--suave)">{chat.today}</li>
          {messages.map((m) => (
            <Bubble
              key={m.id}
              {...m}
              deliveredLabel={chat.delivered}
              removeLabel={chat.removePhoto}
              onRemove={m.fileId && step !== "sending" && step !== "done" ? () => removeFile(m.fileId) : undefined}
            />
          ))}
          {!waiting && written && (
            <li className="animate-page-enter flex flex-wrap gap-2 max-sm:hidden" role="group" aria-label={chat.attachLabel}>
              {actions}
            </li>
          )}
          {finished && (
            <li ref={bannerRef} className="animate-page-enter flex flex-col gap-3 rounded-2xl bg-(--azul) p-4 text-white">
              <p className="titulo text-xl">{chat.bannerTitle}</p>
              <div className="banner-buttons">
                <SocialButtons />
              </div>
            </li>
          )}
          {typing && (
            <li aria-hidden="true" className="flex justify-start">
              <span className="flex h-10 items-center gap-1 rounded-2xl rounded-bl-md bg-(--surface-muted) px-4">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </span>
            </li>
          )}
        </ul>
      </div>

      <div className="flex shrink-0 flex-col gap-2">
        {!waiting && step === "budget" && (
          <div role="group" aria-label={chat.labels.budget} className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <button key={b} type="button" onClick={() => answer("budget", b)} className={replySecondary}>
                <RollText text={b} />
              </button>
            ))}
          </div>
        )}
        {!waiting && step === "confirm" && (
          <div className="flex flex-wrap items-center gap-4 py-2">
            <button ref={sendRef} type="button" onClick={() => send(c.send)} className="btn-send roll-host txt focus-ring">
              <PlaneIcon />
              <RollText text={c.send} />
            </button>
            <button type="button" onClick={edit} className={replySecondary}>
              <RollText text={chat.edit} />
            </button>
          </div>
        )}
        {!waiting && step === "edit" && (
          <div role="group" aria-label={chat.which} className="flex flex-wrap gap-2">
            {STEPS.map((f) => (
              <button key={f} type="button" onClick={() => editField(f)} className={replySecondary}>
                <RollText text={chat.labels[f]} />
              </button>
            ))}
          </div>
        )}
        {!waiting && step === "failed" && (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => send(chat.retry)} className={replyPrimary}>
              <RollText text={chat.retry} />
            </button>
            <Link href={localize("/")} className={replySecondary}>
              <RollText text={t.home.goHome} />
            </Link>
            <a href="mailto:julianlipari1@gmail.com" className={replySecondary}>
              <RollText text={chat.byMail} />
            </a>
          </div>
        )}

        {((step === "description" && hasAudio) || ((written || step === "confirm") && links.length > 0)) && (
          <ul className="flex list-none flex-wrap gap-2" aria-label={chat.attachLabel}>
            {step === "description" && files.filter((f) => f.type.startsWith("audio/")).map((f) => (
              <li key={f.id} className="w-full">
                <VoiceMessage file={f} onRemove={() => removeFile(f.id)} />
              </li>
            ))}
            {links.map((l) => (
              <li key={l} className="txt flex items-center gap-2 rounded-full bg-(--surface-muted) px-3 py-1 text-xs">
                <LinkIcon className="h-3 w-3" />
                <span className="max-w-48 truncate">{l}</span>
                <button type="button" onClick={() => setLinks(links.filter((x) => x !== l))} aria-label={chat.remove(l)} className="cursor-pointer rounded-full px-1 text-base focus-ring">×</button>
              </li>
            ))}
          </ul>
        )}
        {written && linkOpen && (
          <div className="flex gap-2">
            <input
              ref={linkRef}
              autoFocus
              type="url"
              inputMode="url"
              aria-label={chat.addLink}
              placeholder="https://"
              className={`${fieldClass} h-10 min-w-0 flex-1 rounded-full`}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addLink(e.currentTarget.value);
                } else if (e.key === "Escape") setLinkOpen(false);
              }}
            />
            <button type="button" onClick={() => addLink(linkRef.current.value)} className={replySecondary}>
              <RollText text={chat.add} />
            </button>
          </div>
        )}
        <p role="status" className="txt text-xs text-(--suave)">
          {voice.recording ? "" : busy ? chat.processing : notice}
        </p>

        {voice.recording && (
          <div role="group" aria-label={chat.recorderLabel} className="flex w-full flex-col gap-3 rounded-2xl bg-(--surface-muted) p-3">
            <div className="flex items-center gap-3">
              <span className="txt flex shrink-0 items-center gap-2 text-sm tabular-nums">
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full bg-(--error) ${voice.paused ? "opacity-40" : "animate-pulse"}`} />
                {Math.floor(voice.seconds / 60)}:{String(voice.seconds % 60).padStart(2, "0")}
              </span>
              <LiveWave stream={voice.stream} paused={voice.paused} />
              <span className="txt shrink-0 text-xs text-(--azul)">
                {voice.paused ? chat.pausedLabel : voice.canDictate ? chat.liveLabel : chat.recording}
              </span>
            </div>
            <p className="txt text-xs">
              {voice.paused ? chat.pausedHint : voice.canDictate ? (step === "description" ? chat.dictating : chat.dictatingShort) : step === "description" ? chat.noDictation : chat.noDictationShort}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {[
                ["discard", chat.short.discard, "M5 7h14M10 7V4h4v3m3 0-1 13H8L7 7", () => voice.stop({ keep: false })],
                voice.paused
                  ? ["resume", chat.short.resume, "M8 5v14l11-7Z", voice.resume]
                  : ["pause", chat.short.pause, "M9 5v14M15 5v14", voice.pause],
                ["stop", chat.short.stop, "M7 7h10v10H7Z", () => voice.stop()],
                ["sendAudio", chat.short.send, "M3 4l18 8-18 8 3-8Zm3 8h9", () => voice.stop({ send: true })],
              ].map(([tip, label, d, onClick]) => (
                <button
                  key={tip}
                  type="button"
                  onClick={onClick}
                  data-tip={tip}
                  className={`txt flex cursor-pointer flex-col items-center gap-1 rounded-2xl border py-2 text-xs focus-ring ${tip === "sendAudio" ? "border-(--azul) bg-(--azul) text-white" : "border-(--gris) bg-(--surface) sm:hover:border-(--azul)"}`}
                >
                  <RecorderIcon d={d} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "description" && (
          <p
            className={`txt self-end text-xs ${
              draftLength >= MIN_DESCRIPTION ? "text-(--success)" : "text-(--suave)"
            }`}
          >
            {draftLength}/{MIN_DESCRIPTION}
          </p>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            addImages([...e.target.files]);
            e.target.value = "";
          }}
        />
        {selfieOpen && <SelfieCamera onShot={(file) => addImages([file])} onClose={() => setSelfieOpen(false)} />}
        {written && !voice.recording && (
          <div role="group" aria-label={chat.attachLabel} className="no-scrollbar -mx-6 flex shrink-0 scroll-px-6 gap-2 overflow-x-auto px-6 py-1 *:shrink-0 sm:hidden">
            {actions}
          </div>
        )}
        {written && (
          <form noValidate onSubmit={submit} className="flex items-end gap-2">
            {/* Honeypot for bots: hidden from people and assistive tech. */}
            <input
              ref={websiteRef}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <label htmlFor="chat-input" className="sr-only">
              {chat.labels[step]}
            </label>
            {voice.recording && !voice.paused && voice.canDictate && (
              <LiveDictation target={dictation} placeholder={chat.speakNow} />
            )}
            {step === "description" ? (
              <textarea
                key="description"
                ref={inputRef}
                {...fieldProps}
                rows={1}
                maxLength={MAX_DESCRIPTION}
                defaultValue={data.description ?? ""}
                placeholder={chat.placeholder.description}
                readOnly={voice.recording && !voice.paused}
                onChange={(e) => setDraftLength(e.target.value.trim().length)}
                className={`${fieldProps.className} field-sizing-content max-h-32 resize-none ${voice.recording && !voice.paused && voice.canDictate ? "sr-only" : ""}`}
              />
            ) : (
              <input
                key={step}
                ref={inputRef}
                {...fieldProps}
                type={step === "email" ? "email" : "text"}
                inputMode={step === "email" ? "email" : "text"}
                autoComplete={step}
                readOnly={voice.recording && !voice.paused}
                autoCapitalize={step === "email" ? "none" : "words"}
                autoCorrect="off"
                spellCheck={false}
                maxLength={step === "email" ? MAX_EMAIL : MAX_NAME}
                onChange={(e) => {
                  setDraftLength(e.target.value.trim().length);
                  if (step === "email") onEmailChange(e);
                }}
                onBlur={step === "email" ? (e) => saveLead(e.target.value) : undefined}
                placeholder={chat.placeholder[step]}
                className={`${fieldProps.className} ${voice.recording && !voice.paused && voice.canDictate ? "sr-only" : ""}`}
              />
            )}
            <div className={voice.recording ? "hidden" : "contents max-sm:hidden"}>
              <button type="button" onClick={() => fileRef.current?.click()} aria-label={chat.addImages} data-tip="images" className={`${barButton} max-sm:hidden`}>
                <ClipIcon />
              </button>
            </div>
            {showMic && (
              <button
                key="mic"
                type="button"
                disabled={!ready}
                onPointerDown={micDown}
                onPointerUp={micUp}
                onPointerCancel={micUp}
                onClick={micKey}
                onContextMenu={(e) => e.preventDefault()}
                aria-label={chat.holdToRecord}
                data-tip="hold"
                className={`flex h-10 w-10 shrink-0 cursor-pointer touch-none select-none items-center justify-center rounded-full border text-white transition-transform [-webkit-touch-callout:none] focus-ring active:scale-125 ${voice.recording && !voice.paused ? "border-(--error) bg-(--error)" : "border-(--negro) bg-(--negro)"}`}
              >
                <MicIcon />
              </button>
            )}
            {(!showMic || voice.paused) && (
              <button
                key="send"
                type="submit"
                disabled={!ready}
                aria-label={chat.sendMessage}
                data-tip="sendText"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--negro) bg-(--negro) text-(--surface) focus-ring"
              >
                <SendIcon />
              </button>
            )}
          </form>
        )}
      </div>
    </section>
    {finished && (
      <section aria-labelledby="mientras" className="animate-page-enter mt-10 flex flex-col gap-6">
        <h2 id="mientras" className="titulo text-2xl">{chat.projectsWhile}</h2>
        <ul className="flex list-none flex-col gap-6">
          {getProyectos(lang).map((p) => (
            <li key={p.slug}>
              <ProjectTile {...p} />
            </li>
          ))}
        </ul>
      </section>
    )}
    </>
  );
}
