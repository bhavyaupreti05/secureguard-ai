/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B1220",
        surface:    "#111827",
        card:       "#1a2235",
        border:     "#1e2d4a",
        primary:    "#3B82F6",
        accent:     "#22C55E",
        danger:     "#EF4444",
        warning:    "#F59E0B",
        muted:      "#6B7280",
        subtle:     "#9CA3AF",
        "primary-glow": "#3B82F640",
        "accent-glow":  "#22C55E40",
        "danger-glow":  "#EF444440",
        "warning-glow": "#F59E0B40",
      },
      fontFamily: {
        sans:  ["Inter", "sans-serif"],
        mono:  ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow:        "0 0 20px #3B82F630",
        "glow-green":"0 0 20px #22C55E30",
        "glow-red":  "0 0 20px #EF444430",
        card:        "0 4px 24px #00000040",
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
