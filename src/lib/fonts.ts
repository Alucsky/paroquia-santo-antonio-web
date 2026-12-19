import localFont from "next/font/local";

// Alegreya and Alegreya Sans: one family for the whole site, drawn for long
// reading and close to the type of printed missals and parish bulletins.
export const textFont = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/alegreya-sans/files/alegreya-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/alegreya-sans/files/alegreya-sans-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../node_modules/@fontsource/alegreya-sans/files/alegreya-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/alegreya-sans/files/alegreya-sans-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/alegreya-sans/files/alegreya-sans-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-text",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const displayFont = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/alegreya/files/alegreya-latin-wght-normal.woff2",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/alegreya/files/alegreya-latin-wght-italic.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
