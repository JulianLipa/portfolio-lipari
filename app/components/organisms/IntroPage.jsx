"use client";

import IntroPanel from "./IntroPanel";

// Mobile: the home's second page. Scrolls like the first one, down to the
// bottom of the screen (same wrapper: -m-6 / p-6 gives the card's shadow room,
// and the top edge fades out under the header).
export default function IntroPage() {
  return (
    <div className="-m-6 mb-0 min-h-0 flex-1 overflow-y-auto p-6 pb-8 no-scrollbar max-sm:[-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_1.5rem)] max-sm:[mask-image:linear-gradient(to_bottom,transparent,#000_1.5rem)]">
      {/* At least as tall as the screen, so the card also reaches down. */}
      <div className="flex min-h-full flex-col *:grow">
        <IntroPanel />
      </div>
    </div>
  );
}
