/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        topaz: {
          50: "#fff8ed",
          100: "#ffefd3",
          200: "#ffdca6",
          300: "#ffc36d",
          400: "#ffa133",
          500: "#ff8a12",
          600: "#f06c07",
          700: "#c75008",
          800: "#9e3e0f",
          900: "#7f3410",
        },
        brand: {
          50: "#eef5ff",
          100: "#dce9ff",
          200: "#bfd6ff",
          300: "#92b9ff",
          400: "#5f93ff",
          500: "#3a70f7",
          600: "#2457e6",
          700: "#1c44c4",
          800: "#1b3a9c",
          900: "#17316f",
          950: "#0b1b46",
        },
        navy: {
          50: "#f4f7fc",
          100: "#e7edf8",
          200: "#c9d8ef",
          300: "#9bb5df",
          400: "#6088c8",
          500: "#3766b0",
          600: "#244c92",
          700: "#1c3d77",
          800: "#132c5a",
          900: "#0c1f43",
          950: "#07142e",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(245,166,35,0.35)",
        soft: "0 24px 60px -28px rgba(11, 27, 70, 0.28)",
        card: "0 10px 34px -18px rgba(11, 27, 70, 0.22)",
        orange: "0 14px 28px -12px rgba(255, 138, 18, 0.65)",
        blue: "0 14px 28px -12px rgba(36, 87, 230, 0.55)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "spin-slow": "spin 18s linear infinite",
        gradient: "gradient 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        gradient: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
    },
  },
  plugins: [],
};
