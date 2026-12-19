// Runs the callback once the page has loaded and the browser has a quiet
// moment. Returns a function that cancels it.
export function onPageIdle(callback: () => void, timeout = 2500): () => void {
  let cancelled = false;
  let idleHandle: number | undefined;
  let timer: number | undefined;

  const schedule = () => {
    if (cancelled) return;
    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(callback, { timeout });
    } else {
      timer = window.setTimeout(callback, 1);
    }
  };

  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule, { once: true });
  }

  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
    if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
    if (timer !== undefined) window.clearTimeout(timer);
  };
}
