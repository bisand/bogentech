/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  // Follow the @nuxtjs/color-mode toggle (classSuffix "-mode"), not just the OS setting
  darkMode: ["selector", ".dark-mode"],
  theme: {
    extend: {
      // Palette from the BogenTech Design Manual v1.1
      colors: {
        brand: {
          "light-teal": "#61BCC5",
          teal: "#1C7C8C",
          deep: "#17667C",
          ink: "#0F2A3D",
          night: "#0B1620",
          pale: "#B2E8EB",
          aqua: "#7FD8DE",
          mid: "#43A0AC",
          muted: "#5B6B78",
          rule: "#DCE3E8",
          wash: "#F3F7F9",
        },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
