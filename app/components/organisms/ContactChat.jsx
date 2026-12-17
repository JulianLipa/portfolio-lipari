"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Confetti from "../atoms/Confetti";
import RollText from "../atoms/RollText";
import { fieldClass } from "../atoms/formStyles";
import { ClipIcon, MicIcon, SendIcon } from "../atoms/ChatIcons";
import StoryAvatar from "../molecules/StoryAvatar";
import SelfieCamera from "../molecules/SelfieCamera";
import { LiveDictation } from "../molecules/LiveDictation";
import SocialButtons from "../molecules/SocialButtons";
import AttachActions from "./contact/AttachActions";
import AttachmentTray from "./contact/AttachmentTray";
import ChatBubble from "./contact/ChatBubble";
import LinkField from "./contact/LinkField";
import ProjectsAfter from "./contact/ProjectsAfter";
import QuickReplies from "./contact/QuickReplies";
import RecorderPanel from "./contact/RecorderPanel";
import { STEPS, WRITTEN } from "./contact/steps";
import { barButton } from "./contact/styles";
import { useAttachments } from "./contact/useAttachments";
import { useBotMessages } from "./contact/useBotMessages";
import { useLeadCapture } from "./contact/useLeadCapture";
import { useMicHold } from "./contact/useMicHold";
import { flyPlane, prefersReducedMotion, spokenEmail } from "./contact/utils";
import {
  MAX_DESCRIPTION,
  MAX_EMAIL,
  MAX_FILES,
  MAX_NAME,
  MIN_DESCRIPTION,
  validateContact,
} from "../../lib/contact";
import { prepareAudio, prepareImage } from "../../lib/attachments";
import { CONTACT_EMAIL } from "../../lib/seo";
import { useVoiceNote } from "../../lib/useVoiceNote";
import { useLanguage } from "../../i18n/LanguageContext";

// The contact page as a conversation: the "bot" (Julián) asks one thing at a
// time and the answers fill the brief sent to /api/contact (same shared
// validation, same honeypot). This file holds the flow; the pieces live in
// ./contact.
export default function ContactChat() {
  const { t, lang, localize } = useLanguage();
  const c = t.contact;
  const chat = c.chat;

  const { messages, waiting, say, addMine, removeByFile } = useBotMessages(lang, chat.greeting);
  const [step, setStep] = useState("name");
  const [data, setData] = useState({});
  const [editing, setEditing] = useState(false);
  const [draftLength, setDraftLength] = useState(0);

  const [linkOpen, setLinkOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(0);
  const { files, links, filesRef, addFile, removeFile, addLink, removeLink, hasAudio: anyAudio } =
    useAttachments(chat, setNotice);
  const { website: honeypotRef, ...lead } = useLeadCapture(data.name);

  const fileRef = useRef(null);
  const sendRef = useRef(null);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  // Focus follows the conversation only once the person has started it, so
  // opening the page never pops up the phone keyboard.
  const started = useRef(false);

  const typing = waiting || step === "sending";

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

  // --- Attachments
  const removeAttachment = (id) => {
    removeFile(id);
    removeByFile(id);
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
        addMine("", { image: item.url, fileId: item.id });
        shown += 1;
      } catch {
        setNotice(chat.badImage);
      }
    }
    setBusy((n) => n - 1);
    if (shown && chat.afterPhoto[step]) say(chat.afterPhoto[step]);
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
      box.value = (box.inputMode === "email" ? spokenEmail(value) : value).slice(0, box.maxLength > 0 ? box.maxLength : MAX_DESCRIPTION);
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
  const mic = useMicHold(voice, startVoice);

  const sayMine = (text) => {
    started.current = true;
    addMine(text);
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
    const { values, invalid } = validateContact({ ...data, [field]: raw }, { hasAudio: anyAudio() });
    sayMine(field === "budget" ? raw : values[field] || raw || chat.audioSent);
    if (invalid.includes(field)) {
      say(c.errors[field]);
      // The text goes back to the box: nobody should retype it.
      if (inputRef.current && field !== "budget") inputRef.current.value = raw;
      return;
    }
    if (field === "email") lead.confirmEmail(values.email, data.name);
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
    lead.cancelPending();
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
          website: honeypotRef.current?.value,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      lead.markSent();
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
    <AttachActions
      voice={voice}
      chat={chat}
      long={step === "description"}
      onRecord={startVoice}
      onImages={() => fileRef.current?.click()}
      onSelfie={() => setSelfieOpen(true)}
      onLink={() => setLinkOpen(true)}
    />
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
        <a className="txt underline" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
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
            <ChatBubble
              key={m.id}
              {...m}
              deliveredLabel={chat.delivered}
              removeLabel={chat.removePhoto}
              onRemove={m.fileId && step !== "sending" && step !== "done" ? () => removeAttachment(m.fileId) : undefined}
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
        {!waiting && (
          <QuickReplies
            step={step}
            t={t}
            localize={localize}
            sendRef={sendRef}
            onBudget={(b) => answer("budget", b)}
            onSend={send}
            onEdit={edit}
            onEditField={editField}
          />
        )}

        {((step === "description" && hasAudio) || ((written || step === "confirm") && links.length > 0)) && (
          <AttachmentTray
            chat={chat}
            files={files}
            links={links}
            showAudio={step === "description"}
            onRemoveFile={removeAttachment}
            onRemoveLink={removeLink}
          />
        )}
        {written && linkOpen && (
          <LinkField
            chat={chat}
            onAdd={(raw) => addLink(raw) && setLinkOpen(false)}
            onClose={() => setLinkOpen(false)}
          />
        )}
        <p role="status" className="txt text-xs text-(--suave)">
          {voice.recording ? "" : busy ? chat.processing : notice}
        </p>

        {voice.recording && <RecorderPanel voice={voice} chat={chat} long={step === "description"} />}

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
              ref={honeypotRef}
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
                type="text"
                inputMode={step === "email" ? "email" : "text"}
                autoComplete={step}
                readOnly={voice.recording && !voice.paused}
                autoCapitalize={step === "email" ? "none" : "words"}
                autoCorrect="off"
                spellCheck={false}
                maxLength={step === "email" ? MAX_EMAIL : MAX_NAME}
                onChange={(e) => {
                  setDraftLength(e.target.value.trim().length);
                  if (step === "email") lead.onEmailInput(e.target.value);
                }}
                onBlur={step === "email" ? (e) => lead.saveLead(e.target.value) : undefined}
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
                {...mic}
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
    {finished && <ProjectsAfter lang={lang} title={chat.projectsWhile} />}
    </>
  );
}
