/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        postsans: ["Poppins", "sans-serif"],
      },

      colors: {
        primary: {
          DEFAULT: "#4840D1",
          light: "#6C66E5",
          dark: "#352FB2",
          subtle: "#EEF0FF",
        },
        danger: "#f44336",
      },

      boxShadow: {
        card: "0 4px 10px rgba(0, 0, 0, 0.08)",

        cardHover: "0 12px 28px rgba(72, 64, 209, 0.25)",

        primaryRing:
          "0 0 0 2px rgba(72, 64, 209, 0.6), 0 10px 30px rgba(72, 64, 209, 0.35)",

        handleGlow: "0 0 0 6px rgba(72, 64, 209, 0.35)",
      },
    },
  },
  plugins: [],
};
