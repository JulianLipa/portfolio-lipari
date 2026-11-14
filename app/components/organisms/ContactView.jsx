"use client";

import { useEffect, useRef, useState } from "react";
import SlideCarousel from "./SlideCarousel";
import RollText from "../atoms/RollText";
import CheckIcon from "../atoms/CheckIcon";
import Confetti from "../atoms/Confetti";
import { fieldClass, choiceChipClass } from "../atoms/formStyles";
import {
  BUDGETS,
  MAX_DESCRIPTION,
  MAX_EMAIL,
  MAX_NAME,
  MIN_DESCRIPTION,
  validateContact,
} from "../../lib/contact";
import { useLanguage } from "../../i18n/LanguageContext";

const SHAKE_MS = 3000;

export default function ContactView() {
  const { t, localize } = useLanguage();
  const c = t.contact;
  const [descLength, setDescLength] = useState(0);
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  // Fields flagged on a failed submit; their labels shake and turn red briefly.
  const [invalid, setInvalid] = useState([]);
  const [shakeKey, setShakeKey] = useState(0);
  const clearTimer = useRef(null);

  useEffect(() => () => clearTimeout(clearTimer.current), []);

  const flag = (fields) => {
    setInvalid(fields);
    setShakeKey((k) => k + 1);
    clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setInvalid([]), SHAKE_MS);
  };

  // `shake` restarts via the key; layout is untouched (transform + color only).
  const labelText = (field, text) => (
    <span
      key={invalid.includes(field) ? `${field}-${shakeKey}` : field}
      className={`inline-block self-start transition-colors duration-500 ${
        invalid.includes(field) ? "animate-label-shake text-(--error)" : ""
      }`}
    >
      {text}
    </span>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    const { values, invalid: missing } = validateContact({
      name: data.get("name"),
      email: data.get("email"),
      description: data.get("description"),
      budget,
    });
    if (missing.length) {
      flag(missing);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: data.get("website") }),
      });
      if (!res.ok) throw new Error();
      formEl.reset();
      setBudget("");
      setDescLength(0);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const form = (
    <div className="flex h-full flex-col gap-6 overflow-y-auto scroll-thin sm:h-auto sm:overflow-visible">
      <Confetti fire={status === "sent"} />
      <div className="flex flex-col gap-2">
        <h1 className="titulo text-3xl leading-[1.1] sm:text-4xl">{c.heading}</h1>
        <p className="txt text-(--gris)">{c.lead}</p>
      </div>
      <form data-cursor="form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Honeypot for bots: hidden from people and assistive tech. */}
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <label className="txt flex flex-col gap-1">
          {labelText("name", c.name)}
          <input
            name="name"
            type="text"
            required
            maxLength={MAX_NAME}
            autoComplete="name"
            className={fieldClass}
          />
        </label>
        <label className="txt flex flex-col gap-1">
          {labelText("email", c.email)}
          <input
            name="email"
            type="email"
            required
            maxLength={MAX_EMAIL}
            autoComplete="email"
            className={fieldClass}
          />
        </label>
        <label className="txt flex flex-col gap-1">
          <span className="flex items-baseline justify-between gap-3">
            {labelText("description", c.description)}
            <span
              aria-live="polite"
              className={`txt text-sm ${
                descLength >= MIN_DESCRIPTION
                  ? "text-(--success)"
                  : "text-(--gris)"
              }`}
            >
              <span
                className={
                  descLength >= MIN_DESCRIPTION
                    ? "text-(--success)"
                    : "text-(--error)"
                }
              >
                {descLength}
              </span>
              /{MIN_DESCRIPTION}
            </span>
          </span>
          <textarea
            name="description"
            required
            maxLength={MAX_DESCRIPTION}
            placeholder={c.descriptionPlaceholder}
            rows={6}
            onChange={(e) => setDescLength(e.target.value.length)}
            className={`${fieldClass} resize-y`}
          />
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="txt mb-1">{labelText("budget", c.budget)}</legend>
          <div className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <label key={b} className="cursor-pointer">
                <input
                  type="radio"
                  name="budget"
                  value={b}
                  checked={budget === b}
                  onChange={() => {
                    setBudget(b);
                  }}
                  className="peer sr-only"
                />
                <span className={choiceChipClass}>
                  <RollText text={b} />
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="roll-host txt cursor-pointer rounded-full border border-(--negro) bg-(--negro) px-4 py-2 text-(--surface) disabled:opacity-40 disabled:cursor-not-allowed focus-ring"
          >
            <RollText text={c.send} />
          </button>
          <p
            role="status"
            aria-live="polite"
            className={`txt flex items-center gap-1.5 text-sm ${
              status === "sent" ? "text-(--success)" : "text-(--error)"
            }`}
          >
            {status === "sent" && (
              <>
                <CheckIcon />
                {c.sent}
              </>
            )}
            {status === "error" && c.error}
          </p>
        </div>
      </form>
    </div>
  );

  return (
    <div className="w-full h-full flex flex-col sm:h-auto">
      <SlideCarousel
        homeHref={localize("/")}
        className="panel-sm"
        names={[c.heading]}
        slides={[{ key: "contact", node: form, className: "slide-panel" }]}
      />
    </div>
  );
}
