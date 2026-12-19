import { act, render, waitFor } from "@testing-library/react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { mockReducedMotion } from "@/test/reduced-motion";

const lenis = vi.hoisted(() => ({
  created: vi.fn(),
  destroyed: vi.fn(),
}));

vi.mock("lenis", () => ({
  default: class {
    constructor(options: unknown) {
      lenis.created(options);
    }

    destroy() {
      lenis.destroyed();
    }
  },
}));

function Probe() {
  useSmoothScroll();
  return null;
}

describe("useSmoothScroll", () => {
  beforeEach(() => {
    lenis.created.mockClear();
    lenis.destroyed.mockClear();
  });

  it("should be able to start smooth scrolling and stop it on unmount", async () => {
    const { unmount } = render(<Probe />);

    await waitFor(() => expect(lenis.created).toHaveBeenCalledTimes(1));
    expect(lenis.created).toHaveBeenCalledWith(
      expect.objectContaining({ anchors: true, autoToggle: true }),
    );

    unmount();
    expect(lenis.destroyed).toHaveBeenCalledTimes(1);
  });

  it("should not be able to start smooth scrolling with reduced motion", async () => {
    const media = mockReducedMotion(true);
    render(<Probe />);

    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 20)));

    expect(lenis.created).not.toHaveBeenCalled();
    media.restore();
  });

  it("should be able to stop smooth scrolling when reduced motion is turned on", async () => {
    const media = mockReducedMotion(false);
    render(<Probe />);
    await waitFor(() => expect(lenis.created).toHaveBeenCalledTimes(1));

    act(() => media.set(true));

    await waitFor(() => expect(lenis.destroyed).toHaveBeenCalledTimes(1));
    media.restore();
  });
});
