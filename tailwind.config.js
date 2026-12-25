/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070E1F",
          900: "#0B1830",
          800: "#132646",
          700: "#1B3460",
        },
        gold: {
          400: "#F0CF6B",
          500: "#D4AF37",
          600: "#B4902A",
        },
        paper: "#F7F5EF",
        ink: "#1C2331",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-globe":
          "radial-gradient(circle at 20% 20%, rgba(212,175,55,0.10), transparent 40%)",
      },
    },
  },
  plugins: [],
};
