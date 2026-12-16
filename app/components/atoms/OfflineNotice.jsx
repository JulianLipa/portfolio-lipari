"use client";

import { useSyncExternalStore } from "react";
import { useLanguage } from "../../i18n/LanguageContext";

const subscribe = (cb) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};

export default function OfflineNotice() {
  const { t } = useLanguage();
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  return (
    <div role="status" className="fixed inset-x-0 bottom-4 z-200 flex justify-center px-4 pointer-events-none">
      {!online && <p className="txt rounded-full bg-(--negro) px-4 py-2 text-sm text-white">{t.home.offline}</p>}
    </div>
  );
}
