/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF2E7A",
        accent: "#E91E63",
        textMain: "#111111",
        textSec: "#777777",
        borderLight: "#EEEEEE",
        cardBg: "#FAFAFA",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #FF2E7A 0%, #E91E63 100%)',
      },
      boxShadow: {
        'luxury': '0 10px 30px rgba(0, 0, 0, 0.03)',
        'luxury-hover': '0 20px 40px rgba(0, 0, 0, 0.08)',
        'glass': '0 8px 32px 0 rgba(255, 46, 122, 0.03)',
      }
    },
  },
  plugins: [],
}
