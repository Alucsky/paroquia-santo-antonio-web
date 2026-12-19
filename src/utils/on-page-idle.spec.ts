import { onPageIdle } from "@/utils/on-page-idle";

function setReadyState(value: DocumentReadyState) {
  Object.defineProperty(document, "readyState", {
    configurable: true,
    get: () => value,
  });
}

describe("onPageIdle", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    Reflect.deleteProperty(document, "readyState");
    Reflect.deleteProperty(window, "requestIdleCallback");
    Reflect.deleteProperty(window, "cancelIdleCallback");
  });

  it("should be able to run right after a page that has already loaded", () => {
    const callback = vi.fn();
    onPageIdle(callback);

    vi.runAllTimers();

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("should be able to wait for the load event", () => {
    setReadyState("loading");
    const callback = vi.fn();
    onPageIdle(callback);

    vi.runAllTimers();
    expect(callback).not.toHaveBeenCalled();

    window.dispatchEvent(new Event("load"));
    vi.runAllTimers();
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("should not be able to run after being cancelled", () => {
    const callback = vi.fn();
    const cancel = onPageIdle(callback);

    cancel();
    vi.runAllTimers();

    expect(callback).not.toHaveBeenCalled();
  });

  it("should not be able to run when cancelled before the page loads", () => {
    setReadyState("loading");
    const callback = vi.fn();
    const cancel = onPageIdle(callback);

    cancel();
    window.dispatchEvent(new Event("load"));
    vi.runAllTimers();

    expect(callback).not.toHaveBeenCalled();
  });

  it("should be able to use requestIdleCallback when the browser has it", () => {
    const cancelIdle = vi.fn();
    const requestIdle = vi.fn((run: () => void) => {
      run();
      return 7;
    });
    Object.assign(window, {
      requestIdleCallback: requestIdle,
      cancelIdleCallback: cancelIdle,
    });
    const callback = vi.fn();

    const cancel = onPageIdle(callback, 500);
    cancel();

    expect(requestIdle).toHaveBeenCalledWith(callback, { timeout: 500 });
    expect(callback).toHaveBeenCalledTimes(1);
    expect(cancelIdle).toHaveBeenCalledWith(7);
  });
});
