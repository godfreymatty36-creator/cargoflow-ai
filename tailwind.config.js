/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050B18",
          900: "#0A1330",
          800: "#0F1B3D",
          700: "#152452",
          600: "#1C2F68",
        },
        navy: {
          DEFAULT: "#0B1E42",
          50: "#EEF1F8",
          100: "#DCE2F1",
          200: "#B4C0E1",
          300: "#8B9ECF",
          400: "#5A70A8",
          500: "#33487F",
          600: "#203567",
          700: "#152452",
          800: "#0F1B3D",
          900: "#0A1330",
        },
        emerald: {
          DEFAULT: "#0FA968",
          50: "#E9FBF3",
          100: "#CFF6E4",
          200: "#9AEBC7",
          300: "#63DCA8",
          400: "#2FC98A",
          500: "#0FA968",
          600: "#0B8A56",
          700: "#096F46",
          800: "#075637",
          900: "#05412A",
        },
        canvas: "#F6F8FC",
        mist: "#EEF2F9",
        line: "#E4E9F2",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10, 19, 48, 0.04), 0 8px 24px -8px rgba(10, 19, 48, 0.10)",
        card: "0 1px 3px rgba(10, 19, 48, 0.06), 0 12px 32px -12px rgba(10, 19, 48, 0.14)",
        glow: "0 0 0 1px rgba(15, 169, 104, 0.15), 0 8px 30px -6px rgba(15, 169, 104, 0.35)",
        panel: "0 20px 60px -20px rgba(10, 19, 48, 0.25)",
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(11,30,66,0.9), rgba(5,11,24,0.98))",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
