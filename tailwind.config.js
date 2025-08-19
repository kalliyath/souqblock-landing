/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: "#FFD700",
        emerald: "#50C878"
      },
      fontFamily: {
        luxury: ["'Poppins'", "sans-serif"]
      }
    },
  },
  plugins: [],
}