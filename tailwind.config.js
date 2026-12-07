/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Space Grotesk"', '"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          950: "#0a0b0d",
          900: "#111317",
          850: "#16191e",
          800: "#1c2026",
          700: "#2a2f37",
          600: "#3a404a",
        },
        accent: {
          DEFAULT: "#7dd3c0",
          strong: "#5ec4ad",
          soft: "rgba(125, 211, 192, 0.12)",
        },
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
