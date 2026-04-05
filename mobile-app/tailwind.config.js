/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        premium: {
          dark: "#0B0E11",
          gold: "#D4AF37",
          goldLight: "#FFD700",
          accent: "#1A1A2E",
          green: "#2E7D32",
        }
      },
      fontFamily: {
        russo: ["Cinzel_700Bold"],
        chakra: ["Cinzel_400Regular"],
        cinzel: ["Cinzel_400Regular"],
      }
    },
  },
  plugins: [],
}
