// Placeholder while a page loads. `data-loading` also hides the footer (see
// globals.css), so it never jumps around under the blocks.
export default function PageLoading() {
  return (
    <div className="flex min-h-[70dvh] flex-col gap-4" aria-busy="true" data-loading="">
      <div className="skeleton h-10 w-2/3" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-5/6" />
      <div className="skeleton mt-4 aspect-video w-full" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-3/5" />
    </div>
  );
}
