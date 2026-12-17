import { useRef } from "react";

// Pointer and keyboard handlers of the hold-to-record button.
export function useMicHold(voice, startVoice) {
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

  return { onPointerDown: micDown, onPointerUp: micUp, onPointerCancel: micUp, onClick: micKey };
}
