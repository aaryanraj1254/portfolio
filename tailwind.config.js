/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Near-black canvas
        ink: {
          950: "#06060A",
          900: "#0A0A12",
          800: "#0F0F1A",
          700: "#16161F",
        },
        // Single accent family: indigo → violet neon
        accent: {
          DEFAULT: "#7C6BFF",
          soft: "#A593FF",
          bright: "#9D8BFF",
          deep: "#4B3BD6",
          glow: "#6D5EF6",
        },
      },
      fontFamily: {
        sans: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1120px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,107,255,0.20), 0 8px 40px -8px rgba(109,94,246,0.45)",
        "glow-sm": "0 0 24px -6px rgba(124,107,255,0.5)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
