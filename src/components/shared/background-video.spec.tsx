import { act, screen, waitFor } from "@testing-library/react";
import { BackgroundVideo } from "@/components/shared/background-video";
import { backgroundVideos } from "@/content/videos";
import { mockReducedMotion } from "@/test/reduced-motion";
import { renderWithProviders } from "@/test/render-with-providers";

// The site runs on photos today, so the video path is tested with a fixture.
const withVideo = {
  ...backgroundVideos.hero,
  mp4: "/videos/hero.mp4",
  webm: "/videos/hero.webm",
};

const play = vi.fn(() => Promise.resolve());
const pause = vi.fn();

function settle() {
  return act(() => new Promise<void>((resolve) => setTimeout(resolve, 20)));
}

function getVideo() {
  return screen.getByTestId("background-video").querySelector("video");
}

describe("BackgroundVideo", () => {
  beforeEach(() => {
    play.mockClear();
    pause.mockClear();
    window.HTMLMediaElement.prototype.play = play;
    window.HTMLMediaElement.prototype.pause = pause;
  });

  it("should be able to show the poster with the alternative text of the locale", () => {
    renderWithProviders(<BackgroundVideo video={withVideo} />, {
      locale: "en",
    });

    expect(
      screen.getByRole("img", { name: backgroundVideos.hero.alt.en }),
    ).toBeInTheDocument();
  });

  it("should be able to show only the photo, with the slow zoom, when there is no video", async () => {
    renderWithProviders(<BackgroundVideo video={backgroundVideos.hero} />);

    await settle();

    expect(getVideo()).toBeNull();
    expect(screen.getByTestId("background-video")).toHaveAttribute(
      "data-zoom",
      "true",
    );
    expect(screen.getByRole("img")).toHaveClass("background-photo");
  });

  it("should be able to keep every home background on a photo of the church", () => {
    for (const media of Object.values(backgroundVideos)) {
      expect(media.poster).toMatch(/^\/images\/church\//);
      expect(media.mp4).toBeUndefined();
      expect(media.webm).toBeUndefined();
    }
  });

  it("should be able to attach and play the video with both formats", async () => {
    renderWithProviders(<BackgroundVideo video={withVideo} />);

    await waitFor(() => expect(getVideo()).not.toBeNull());
    const video = getVideo() as HTMLVideoElement;
    const sources = [...video.querySelectorAll("source")].map((source) =>
      source.getAttribute("src"),
    );

    expect(sources).toEqual([withVideo.webm, withVideo.mp4]);
    expect(screen.getByTestId("background-video")).toHaveAttribute(
      "data-zoom",
      "false",
    );
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("aria-hidden", "true");
    await waitFor(() => expect(play).toHaveBeenCalled());
  });

  it("should be able to fade the video in once it is playing", async () => {
    renderWithProviders(<BackgroundVideo video={withVideo} />);
    await waitFor(() => expect(getVideo()).not.toBeNull());
    const video = getVideo() as HTMLVideoElement;

    expect(video).toHaveAttribute("data-playing", "false");
    act(() => {
      video.dispatchEvent(new Event("playing"));
    });

    expect(video).toHaveAttribute("data-playing", "true");
  });

  it("should not be able to load the video with reduced motion", async () => {
    const media = mockReducedMotion(true);
    renderWithProviders(<BackgroundVideo video={withVideo} />);

    await settle();

    expect(getVideo()).toBeNull();
    expect(screen.getByRole("img")).toBeInTheDocument();
    media.restore();
  });

  it("should be able to remove the video when reduced motion is turned on", async () => {
    const media = mockReducedMotion(false);
    renderWithProviders(<BackgroundVideo video={withVideo} />);
    await waitFor(() => expect(getVideo()).not.toBeNull());

    act(() => media.set(true));

    await waitFor(() => expect(getVideo()).toBeNull());
    media.restore();
  });

  it("should not be able to load the video when the visitor saves data", async () => {
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: true },
    });
    renderWithProviders(<BackgroundVideo video={withVideo} />);

    await settle();

    expect(getVideo()).toBeNull();
    Reflect.deleteProperty(navigator, "connection");
  });
});
