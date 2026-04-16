/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#f7f4ee",
        surface: "#fffaf2",
        card: "#fffdf8",
        border: "#d9d1c4",
        primary: "#be185d",
        accent: "#166534",
        danger: "#b91c1c",
        warning: "#b45309",
        muted: "#6b6254",
        subtle: "#8a8172",
        "primary-glow": "#be185d26",
        "accent-glow": "#16653426",
        "danger-glow": "#b91c1c26",
        "warning-glow": "#b4530926",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 10px 24px rgba(190, 24, 93, 0.14)",
        "glow-green": "0 10px 24px rgba(22, 101, 52, 0.12)",
        "glow-red": "0 10px 24px rgba(185, 28, 28, 0.12)",
        card: "0 18px 40px rgba(54, 44, 29, 0.06)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "spin-slow":  "spin 3s linear infinite",
        "fade-in":    "fadeIn 0.4s ease both",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0, transform: "translateY(8px)" },
          to:   { opacity: 1, transform: "translateY(0)" },
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
