"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CursorTagContext = createContext({ enabled: true, setEnabled() {} });
const STORAGE_KEY = "cursorTag";

// Whether the pointer-following label (and the hover hints that now use it)
// is on. Stored per browser; default on.
export function CursorTagProvider({ children }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "off") setEnabled(false);
    } catch {
      // ignore (private browsing, etc.)
    }
  }, []);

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
