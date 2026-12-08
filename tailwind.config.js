/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        serif: ["Newsreader", "Georgia", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        paper: {
          DEFAULT: "#FAF9F6",
          subtle: "#F3F1EC",
          card: "#FFFFFF",
          border: "#E4E0D8",
        },
        ink: {
          DEFAULT: "#18181B",
          secondary: "#52525B",
          muted: "#71717A",
        },
        cobalt: {
          DEFAULT: "#1D4ED8",
          dark: "#1E3A8A",
        },
      },
    },
  },
  plugins: [],
};
