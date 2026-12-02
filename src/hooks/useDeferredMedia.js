import { useEffect, useState } from "react";

/**
 * Returns true once the browser is idle after first paint, and only when the
 * visitor is not on a metered or very slow connection. Heavy media (the hero
 * video) is attached only after this flips, so it never competes with LCP.
 */
export function useDeferredMedia({ enabled = true } = {}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    if (
      connection?.saveData ||
      /2g/.test(connection?.effectiveType || "")
    ) {
      return;
    }

    let idleId;
    let timeoutId;
    const start = () => {
      const schedule =
        window.requestIdleCallback || ((callback) => window.setTimeout(callback, 200));
      idleId = schedule(() => setReady(true), { timeout: 2000 });
    };

    if (document.readyState === "complete") {
      timeoutId = window.setTimeout(start, 0);
    } else {
      window.addEventListener("load", start, { once: true });
    }

    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timeoutId);
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
    };
  }, [enabled]);

  return enabled && ready;
}
