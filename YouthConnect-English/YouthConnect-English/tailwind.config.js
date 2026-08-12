/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1CABE2",
          dark: "#0E7FAE",
          light: "#F5F5F5",
          soft: "#E6F6FC",
        },
        ink: "#333333",
        border: "#E5E7EB",
      },
      fontFamily: {
        sans: ["Inter", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.05)",
        nav: "0 -1px 8px rgba(0,0,0,0.05)",
        soft: "0 4px 16px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
