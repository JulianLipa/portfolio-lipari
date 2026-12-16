"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";

// A small camera in a dialog. `onShot(file)` gets a JPEG; the camera is off
// again as soon as the dialog closes.
export default function SelfieCamera({ onShot, onClose }) {
  const { t } = useLanguage();
  const chat = t.contact.chat;
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let stream;
    let alive = true;
    dialogRef.current.showModal();
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
        if (!alive) return stream.getTracks().forEach((track) => track.stop());
        videoRef.current.srcObject = stream;
      } catch {
        if (alive) setFailed(true);
      }
    })();
    return () => {
      alive = false;
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const shoot = () => {
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    // Mirrored, like the preview.
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (blob) onShot(new File([blob], "selfie.jpg", { type: "image/jpeg" }));
        onClose();
      },
      "image/jpeg",
      0.9,
    );
  };

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-label={chat.selfie} className="m-auto w-[min(92vw,28rem)] rounded-3xl bg-(--surface) p-4 text-(--negro) backdrop:bg-black/70">
      <div className="flex flex-col gap-3">
        <p className="titulo text-xl">{chat.selfie}</p>
        {failed ? (
          <p role="alert" className="txt">{chat.cameraError}</p>
        ) : (
          <video ref={videoRef} autoPlay muted playsInline onLoadedMetadata={() => setReady(true)} className="aspect-square w-full -scale-x-100 rounded-2xl bg-(--surface-muted) object-cover" />
        )}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-pill txt focus-ring">
            {chat.cancel}
          </button>
          {!failed && (
            <button type="button" onClick={shoot} disabled={!ready} data-tip="shoot" className="txt h-10 cursor-pointer rounded-full bg-(--azul) px-5 text-white focus-ring disabled:opacity-50">
              {chat.takePhoto}
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
