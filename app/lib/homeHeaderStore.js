"use client";

import { useSyncExternalStore } from "react";

// The mobile header lives in AppShell (it persists across pages) but shows two
// things that belong to the page's carousel, which publishes them here:
//   - the pager (page dots), centred in the header: `pager` = { names, active, go }
//   - on the home page, the logo button: it appears once you leave the first
//     slide and scrolls back to it (`active` / `goFirst`).
// Everywhere else the logo just links home.
let state = { active: 0, goFirst: null, pager: null };
const listeners = new Set();

export const setHomeHeader = (next) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useHomeHeader = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );
