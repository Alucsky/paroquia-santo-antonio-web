import { Box, type BoxProps } from "@chakra-ui/react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import type { BackgroundVideo as BackgroundVideoSource } from "@/content/videos";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { onPageIdle } from "@/utils/on-page-idle";

type Props = Omit<BoxProps, "children"> & {
  video: BackgroundVideoSource;
  priority?: boolean;
  sizes?: string;
  objectPosition?: string;
};

type ConnectionAwareNavigator = Navigator & {
  connection?: { saveData?: boolean };
};

function prefersLessData(): boolean {
  return (navigator as ConnectionAwareNavigator).connection?.saveData === true;
}

// Fills its positioned parent with a poster image and, when motion is welcome,
// a muted looping video on top of it. The poster is the only thing in the
// server HTML, so it is what the browser paints first. The video is attached
// once the page has loaded and gone idle, and only near the viewport.
export function BackgroundVideo({
  video,
  priority = false,
  sizes = "100vw",
  objectPosition = "50% 50%",
  ...rest
}: Props) {
  const { locale = DEFAULT_LOCALE } = useRouter();
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pageIdle, setPageIdle] = useState(false);
  const [inView, setInView] = useState(false);
  const [attached, setAttached] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => onPageIdle(() => setPageIdle(true)), []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting === true),
      { rootMargin: "200px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const motionAllowed = !reducedMotion;

  useEffect(() => {
    if (!motionAllowed) {
      setAttached(false);
      setPlaying(false);
      return;
    }
    if (pageIdle && inView && !prefersLessData()) setAttached(true);
  }, [motionAllowed, pageIdle, inView]);

  useEffect(() => {
    const element = videoRef.current;
    if (!attached || !element) return;
    if (inView) {
      element.play()?.catch(() => {});
    } else {
      element.pause();
    }
  }, [attached, inView]);

  const alt = video.alt[locale as keyof typeof video.alt] ?? video.alt.pt;

  return (
    <Box
      ref={containerRef}
      position="absolute"
      inset="0"
      overflow="hidden"
      data-testid="background-video"
      {...rest}
    >
      <Image
        src={video.poster}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectFit: "cover", objectPosition }}
      />
      {attached ? (
        <video
          ref={videoRef}
          className="background-video"
          data-playing={playing ? "true" : "false"}
          style={{ objectPosition }}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => setPlaying(true)}
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      ) : null}
    </Box>
  );
}
