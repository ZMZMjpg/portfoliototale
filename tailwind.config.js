/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        charcoal: "#111111",
        bone: "#F5F5F5",
        muted: "#929292",
        silver: "#C9CCD1",
        electric: "#6E8BFF",
      },
      fontFamily: {
        display: ['"Instrument Sans"', "Inter", "system-ui", "sans-serif"],
        sans: ['"Instrument Sans"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
    },
  },
  plugins: [],
};
