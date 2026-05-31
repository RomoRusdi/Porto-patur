/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Cinematic dark palette
        ink: {
          950: "#04060f", // near-black base
          900: "#070b1a",
          800: "#0b1228",
          700: "#101a3a",
        },
        navy: {
          DEFAULT: "#0a1330",
          glow: "#1c3a8f",
        },
        // Warm red accent used for script-style section labels
        accent: {
          DEFAULT: "#E23B3B",
          soft: "#ff6b6b",
        },
      },
      fontFamily: {
        // Elegant display script for big titles ("Portofolio", section titles)
        display: ['"Playfair Display"', "Georgia", "serif"],
        script: ['"Great Vibes"', '"Playfair Display"', "cursive"],
        // Clean modern sans for body
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "aurora":
          "radial-gradient(60% 50% at 50% 0%, rgba(28,58,143,0.45) 0%, rgba(10,19,48,0) 70%)",
        "navy-fade":
          "linear-gradient(180deg, #04060f 0%, #070b1a 40%, #0b1228 100%)",
      },
      keyframes: {
        "aurora-shift": {
          "0%, 100%": { transform: "translate3d(-4%, 0, 0) scale(1.05)", opacity: "0.6" },
          "50%": { transform: "translate3d(4%, 2%, 0) scale(1.15)", opacity: "0.9" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        aurora: "aurora-shift 14s ease-in-out infinite",
        float: "float-slow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
