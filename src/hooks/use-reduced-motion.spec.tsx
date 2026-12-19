import { act, render, screen } from "@testing-library/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { mockReducedMotion } from "@/test/reduced-motion";

function Probe() {
  return <div data-testid="probe">{String(useReducedMotion())}</div>;
}

describe("useReducedMotion", () => {
  it("should be able to report that motion is welcome by default", () => {
    render(<Probe />);

    expect(screen.getByTestId("probe")).toHaveTextContent("false");
  });

  it("should be able to follow the reduced motion preference when it changes", () => {
    const media = mockReducedMotion(false);
    render(<Probe />);

    act(() => media.set(true));

    expect(screen.getByTestId("probe")).toHaveTextContent("true");
    media.restore();
  });
});
