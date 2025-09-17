/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      keyframes: {
        pulse: {
          "0%,100%": { opacity: "0.8" },
          "50%": { opacity: "1" },
        },
        spin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        pulse: "pulse 10s ease-in-out infinite",
        spin: "spin 50s linear infinite",
      },
    },
  },
  plugins: [],
};
