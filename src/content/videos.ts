// Background videos of the site. To swap a video, replace the files in
// public/videos/ (same names) or point the entry below to the new files.
// Each entry needs an mp4 (H.264), a webm and a poster image. The poster is
// what loads first and what people with reduced motion see instead of the
// video, so it should be a frame of the same footage.
//
// Sources and licenses of the current test footage: docs/videos.md

export type VideoAlt = { pt: string; en: string; es: string };

export type BackgroundVideo = {
  mp4: string;
  webm: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  alt: VideoAlt;
};

export const backgroundVideos = {
  hero: {
    mp4: "/videos/hero.mp4",
    webm: "/videos/hero.webm",
    poster: "/videos/hero-poster.jpg",
    posterWidth: 1280,
    posterHeight: 720,
    alt: {
      pt: "Vista aérea da torre de uma igreja entre árvores",
      en: "Aerial view of a church tower among trees",
      es: "Vista aérea de la torre de una iglesia entre árboles",
    },
  },
  patron: {
    mp4: "/videos/patron.mp4",
    webm: "/videos/patron.webm",
    poster: "/videos/patron-poster.jpg",
    posterWidth: 1280,
    posterHeight: 720,
    alt: {
      pt: "Capela branca vista de cima, entre plantações",
      en: "White chapel seen from above, among fields",
      es: "Capilla blanca vista desde arriba, entre cultivos",
    },
  },
  visit: {
    mp4: "/videos/visit.mp4",
    webm: "/videos/visit.webm",
    poster: "/videos/visit-poster.jpg",
    posterWidth: 1280,
    posterHeight: 720,
    alt: {
      pt: "Vista aérea de uma igreja no meio da cidade",
      en: "Aerial view of a church in the middle of a town",
      es: "Vista aérea de una iglesia en medio de la ciudad",
    },
  },
} as const satisfies Record<string, BackgroundVideo>;

export type BackgroundVideoKey = keyof typeof backgroundVideos;
