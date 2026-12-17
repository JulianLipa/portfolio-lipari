// The contact chat's own placeholder: header, two messages and the text box,
// at the same height as the chat.
export default function ChatLoading() {
  return (
    <div className="flex h-[calc(100dvh-9rem)] max-sm:h-[calc(100dvh-10.5rem)] min-h-96 flex-col gap-4" aria-busy="true" data-loading="">
      <div className="flex items-center gap-3">
        <div className="skeleton h-12 w-12 shrink-0 rounded-full" />
        <div className="skeleton h-8 w-1/2" />
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2">
        <div className="skeleton h-14 w-3/5 rounded-2xl" />
        <div className="skeleton h-20 w-4/5 rounded-2xl" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton h-10 flex-1 rounded-full" />
        <div className="skeleton h-10 w-10 shrink-0 rounded-full" />
      </div>
    </div>
  );
}
