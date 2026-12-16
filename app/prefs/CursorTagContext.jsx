"use client";

import { createContext, useContext, useState, useSyncExternalStore } from "react";

const CursorTagContext = createContext({ enabled: true, setEnabled() {} });
const STORAGE_KEY = "cursorTag";

const stored = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true; // private browsing
  }
};

// Whether the pointer-following label (and the hover hints that now use it)
// is on. Stored per browser; default on.
export function CursorTagProvider({ children }) {
  const saved = useSyncExternalStore(() => () => {}, stored, () => true);
  const [choice, setEnabled] = useState(null);
  const enabled = choice ?? saved;

  const update = (value) => {
    setEnabled(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value ? "on" : "off");
    } catch {
      // ignore
    }
  };

  return (
    <CursorTagContext.Provider value={{ enabled, setEnabled: update }}>
      {children}
    </CursorTagContext.Provider>
  );
}

export const useCursorTagSetting = () => useContext(CursorTagContext);
