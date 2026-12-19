import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { onPageIdle } from "@/utils/on-page-idle";

// Smooth wheel scrolling with Lenis. Touch devices keep their native scroll,
// and people who ask for reduced motion never load the library.
export function useSmoothScroll() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;

    const cancelIdle = onPageIdle(() => {
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          autoToggle: true,
          lerp: 0.12,
        });
        destroy = () => lenis.destroy();
      });
    });

    return () => {
      cancelled = true;
      cancelIdle();
      destroy?.();
    };
  }, [reducedMotion]);
}
