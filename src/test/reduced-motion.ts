// Replaces window.matchMedia with a controllable prefers-reduced-motion query.
export function mockReducedMotion(initial: boolean) {
  const original = window.matchMedia;
  const listeners = new Set<() => void>();
  let matches = initial;

  window.matchMedia = ((query: string) => ({
    get matches() {
      return matches;
    },
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: (_type: string, listener: () => void) => {
      listeners.add(listener);
    },
    removeEventListener: (_type: string, listener: () => void) => {
      listeners.delete(listener);
    },
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;

  return {
    set(value: boolean) {
      matches = value;
      for (const listener of listeners) listener();
    },
    restore() {
      window.matchMedia = original;
    },
  };
}
