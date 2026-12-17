// Shared classes of the chat buttons.
const reply =
  "roll-host txt inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-4 py-2 focus-ring max-sm:min-h-12 max-sm:font-medium sm:transition-colors sm:duration-300";
export const replySecondary = `${reply} border-(--gris) bg-(--surface) sm:hover:border-(--negro)`;
export const replyPrimary = `${reply} border-(--negro) bg-(--negro) text-(--surface)`;
export const replyIcon = `${replySecondary} gap-2`;
export const barButton =
  "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--gris) bg-(--surface) focus-ring sm:transition-colors sm:duration-300 sm:hover:border-(--azul) sm:hover:text-(--azul)";
