// Backgrounds of the home sections. Today each one is a photo of the Matriz
// with a slow zoom. To use a video later, put the files in public/videos/ and
// add `mp4` (H.264) and `webm` to the entry: the photo then becomes the
// poster, which is what loads first and what people with reduced motion see.
//
//   hero: {
//     mp4: "/videos/hero.mp4",
//     webm: "/videos/hero.webm",
//     poster: "/images/church/facade-banner-1.jpg",
//     ...
//   }
//
// Target for a video: 1280x720, no audio, 8 to 12 seconds, up to 3 MB a file.

export type VideoAlt = { pt: string; en: string; es: string };

export type BackgroundVideo = {
  mp4?: string;
  webm?: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  alt: VideoAlt;
};

export const backgroundVideos: Record<
  "hero" | "patron" | "visit",
  BackgroundVideo
> = {
  hero: {
    poster: "/images/church/facade-banner-1.jpg",
    posterWidth: 1400,
    posterHeight: 500,
    alt: {
      pt: "Igreja Matriz de Dois Vizinhos vista de cima, com o telhado vermelho e a escadaria",
      en: "The main church of Dois Vizinhos seen from above, with its red roof and the steps",
      es: "La iglesia Matriz de Dois Vizinhos vista desde arriba, con el techo rojo y la escalinata",
    },
  },
  patron: {
    poster: "/images/church/interior-nave.jpg",
    posterWidth: 614,
    posterHeight: 768,
    alt: {
      pt: "Nave da Igreja Matriz durante uma celebração, com a cruz ao fundo",
      en: "Nave of the main church during a celebration, with the cross at the back",
      es: "Nave de la iglesia Matriz durante una celebración, con la cruz al fondo",
    },
  },
  visit: {
    poster: "/images/church/facade-banner-2.jpg",
    posterWidth: 1400,
    posterHeight: 500,
    alt: {
      pt: "Fachada da Igreja Matriz com a torre e a imagem de Santo Antônio",
      en: "Front of the main church with the tower and the statue of Saint Anthony",
      es: "Fachada de la iglesia Matriz con la torre y la imagen de San Antonio",
    },
  },
};

export type BackgroundVideoKey = keyof typeof backgroundVideos;
