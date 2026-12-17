"use client";

import { useEffect, useRef, useState } from "react";

const MAX_SECONDS = 120;
// Recogniser errors that restarting will not fix.
const FATAL = new Set(["not-allowed", "service-not-allowed", "network", "audio-capture", "language-not-supported"]);

const join = (...parts) => parts.map((p) => p.trim()).filter(Boolean).join(" ");
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// One recognition session's results as a single string. Built from the whole
// list each time, and a result that repeats and extends the previous one
// (Chrome on Android) replaces it instead of adding to it.
function transcriptOf(results) {
  const parts = [];
  for (const result of results) {
    const text = result[0].transcript.trim();
    const last = parts.at(-1);
    if (last && text.toLowerCase().startsWith(last.toLowerCase())) parts[parts.length - 1] = text;
    else parts.push(text);
  }
  return join(...parts);
}

// The browser allows one recogniser at a time: the previous one, even from an
// earlier message, is aborted before the next starts.
const active = { recognizer: null };
// Only one recogniser may listen at a time: stop the previous one.
const claim = (speech) => {
  active.recognizer?.abort?.();
  active.recognizer = speech;
};

// Records a voice note and, where the browser can (Chrome, Edge, Safari),
// dictates it into the text box as you speak. `read`/`write` are the box;
// `onDone(blob, { dictated, send })` receives the finished recording.
export function useVoiceNote({ lang, read, write, onDone, onError }) {
  const [status, setStatus] = useState("idle"); // idle | recording | paused
  const [seconds, setSeconds] = useState(0);
  const [stream, setStream] = useState(null);
  const [canDictate, setCanDictate] = useState(true);
  const session = useRef(null);
  const starting = useRef(false);
  const alive = useRef(true);

  // Starts a recogniser that writes after whatever the box holds right now.
  const listen = (s, attempt = 0) => {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech || s.speechFailed) return;
    const speech = new Speech();
    const before = read();
    speech.lang = lang === "es" ? "es-AR" : "en-US";
    speech.continuous = true;
    speech.interimResults = true;
    speech.onresult = (e) => {
      if (s.speech !== speech || s.discarded) return;
      const text = transcriptOf(e.results);
      if (!text) return;
      s.dictated = true;
      // A sentence starts after nothing or after closing punctuation.
      write(join(before, !before.trim() || /[.!?]\s*$/.test(before) ? capitalize(text) : text));
    };
    speech.onerror = (e) => {
      if (FATAL.has(e.error)) {
        s.speechFailed = true;
        setCanDictate(false);
      }
    };
    // Browsers stop listening after a silence: carry on while still recording.
    speech.onend = () => {
      if (s.speech !== speech) return;
      s.listening = false;
      if (s.recorder.state === "recording" && !s.stopping) again(s, speech, 0);
      else s.ended?.();
    };
    claim(speech);
    s.speech = speech;
    try {
      speech.start();
      s.listening = true;
    } catch {
      // Still busy letting go of the last one: try again shortly.
      if (attempt < 8) again(s, speech, attempt + 1);
    }
  };

  const again = (s, speech, attempt) =>
    setTimeout(() => {
      if (s.speech === speech && !s.stopping && s.recorder.state === "recording") listen(s, attempt);
    }, 200);

  const stop = ({ keep = true, send = false } = {}) => {
    const s = session.current;
    if (!s || s.stopping) return;
    Object.assign(s, { stopping: true, keep, send });
    clearInterval(s.timer);
    if (!keep) {
      s.discarded = true;
      if (s.dictated && alive.current) write(s.original);
    }
    try {
      s.speech?.stop();
    } catch {}
    if (s.recorder.state !== "inactive") s.recorder.stop();
  };

  const pause = () => {
    const s = session.current;
    if (!s || s.stopping || s.recorder.state !== "recording") return;
    s.recorder.pause();
    try {
      s.speech?.stop();
    } catch {}
    setStatus("paused");
  };

  const resume = () => {
    const s = session.current;
    if (!s || s.stopping || s.recorder.state !== "paused") return;
    s.recorder.resume();
    // Whatever was corrected by hand during the pause is kept.
    listen(s);
    setStatus("recording");
  };

  const start = async () => {
    if (session.current || starting.current) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      onError("unsupported");
      return;
    }
    starting.current = true;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch {
      starting.current = false;
      onError("denied");
      return;
    }
    starting.current = false;
    if (!alive.current) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    const recorder = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });
    const chunks = [];
    const s = { recorder, original: read(), dictated: false };
    session.current = s;
    setStream(stream);
    setCanDictate(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));

    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      // Let the recogniser deliver its last words.
      if (s.listening)
        await new Promise((resolve) => {
          s.ended = resolve;
          setTimeout(resolve, 1500);
        });
      s.speech?.abort?.();
      session.current = null;
      if (!alive.current) return;
      setStatus("idle");
      setStream(null);
      if (s.keep && chunks.length)
        onDone(new Blob(chunks, { type: recorder.mimeType }), { dictated: s.dictated, send: s.send, seconds: s.seconds });
    };

    setSeconds(0);
    setStatus("recording");
    recorder.start();
    listen(s);
    let elapsed = 0;
    s.timer = setInterval(() => {
      if (recorder.state !== "recording") return;
      elapsed += 1;
      s.seconds = elapsed;
      setSeconds(elapsed);
      if (elapsed >= MAX_SECONDS) stop();
    }, 1000);
  };

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      stop({ keep: false });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- unmount only
  }, []);

  return { recording: status !== "idle", paused: status === "paused", seconds, stream, canDictate, start, stop, pause, resume };
}
