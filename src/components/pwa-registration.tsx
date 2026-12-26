import { useEffect } from "react";

export function PwaRegistration() {
  useEffect(() => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register("/service-worker.js", { scope: "/" }).catch(() => {
      // Core online learning remains available when service workers are unsupported.
    });
  }, []);
  return null;
}
