import { useRef } from "react";
import RollText from "../../atoms/RollText";
import { fieldClass } from "../../atoms/formStyles";
import { replySecondary } from "./styles";

// The box to paste a link to a reference or a site.
export default function LinkField({ chat, onAdd, onClose }) {
  const linkRef = useRef(null);
  return (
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
                  onAdd(e.currentTarget.value);
                } else if (e.key === "Escape") onClose();
              }}
            />
            <button type="button" onClick={() => onAdd(linkRef.current.value)} className={replySecondary}>
              <RollText text={chat.add} />
            </button>
          </div>
  );
}
