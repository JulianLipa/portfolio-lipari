import Link from "next/link";
import RollText from "../../atoms/RollText";
import { PlaneIcon } from "../../atoms/ChatIcons";
import { BUDGETS } from "../../../lib/contact";
import { CONTACT_EMAIL } from "../../../lib/seo";
import { replyPrimary, replySecondary } from "./styles";
import { STEPS } from "./steps";

// The buttons that answer a step: budget, confirm, what to edit, retry.
export default function QuickReplies({ step, t, localize, sendRef, onBudget, onSend, onEdit, onEditField }) {
  const c = t.contact;
  const chat = c.chat;
  return (
    <>
        {step === "budget" && (
          <div role="group" aria-label={chat.labels.budget} className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <button key={b} type="button" onClick={() => onBudget(b)} className={replySecondary}>
                <RollText text={b} />
              </button>
            ))}
          </div>
        )}
        {step === "confirm" && (
          <div className="flex flex-wrap items-center gap-4 py-2">
            <button ref={sendRef} type="button" onClick={() => onSend(c.send)} className="btn-send roll-host txt focus-ring">
              <PlaneIcon />
              <RollText text={c.send} />
            </button>
            <button type="button" onClick={onEdit} className={replySecondary}>
              <RollText text={chat.edit} />
            </button>
          </div>
        )}
        {step === "edit" && (
          <div role="group" aria-label={chat.which} className="flex flex-wrap gap-2">
            {STEPS.map((f) => (
              <button key={f} type="button" onClick={() => onEditField(f)} className={replySecondary}>
                <RollText text={chat.labels[f]} />
              </button>
            ))}
          </div>
        )}
        {step === "failed" && (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onSend(chat.retry)} className={replyPrimary}>
              <RollText text={chat.retry} />
            </button>
            <Link href={localize("/")} className={replySecondary}>
              <RollText text={t.home.goHome} />
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className={replySecondary}>
              <RollText text={chat.byMail} />
            </a>
          </div>
        )}
    </>
  );
}
