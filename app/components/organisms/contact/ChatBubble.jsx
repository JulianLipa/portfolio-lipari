import CheckIcon from "../../atoms/CheckIcon";

// One message (text or photo) with its time and, if mine, the delivered mark.
export default function ChatBubble({ from, text, image, time, deliveredLabel, removeLabel, onRemove }) {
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
