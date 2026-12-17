/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        topaz: {
          50: "#fff8e7",
          100: "#feefc3",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f5a623",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        navy: {
          50: "#f0f4fa",
          100: "#dbe4f3",
          800: "#1e2a4a",
          900: "#0b1220",
          950: "#060a14",
        },
        cyan: { 400: "#22d3ee", 500: "#06b6d4" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(245,166,35,0.35)",
        card: "0 10px 40px -10px rgba(0,0,0,0.25)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "gradient": "gradient 8s linear infinite",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        gradient: { "0%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" }, "100%": { backgroundPosition: "0% 50%" } },
      },
    },
  },
  plugins: [],
};