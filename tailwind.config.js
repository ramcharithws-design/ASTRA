/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // ---- COLOR PALETTE -------------------------------------------------
      // Edit these values to change the entire site's color scheme in one place.
      colors: {
        base: {
          bg: "#050505", // primary background
          panel: "#111111", // secondary background
          card: "#161616", // card background
        },
        gold: {
          DEFAULT: "#D4AF37", // primary gold
          light: "#F5D061", // luxury gold (gradient highlight)
        },
        ink: {
          DEFAULT: "#FFFFFF", // primary text
          soft: "#BFBFBF", // secondary text
        },
      },
      // ---- TYPOGRAPHY -----------------------------------------------------
      fontFamily: {
        display: ["'Fraunces'", "serif"], // elegant editorial serif for headings
        body: ["'Inter'", "sans-serif"], // clean neutral sans for body copy
      },
      // ---- CUSTOM ANIMATIONS -----------------------------------------------
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: 0.4 },
          "50%": { opacity: 0.9 },
        },
      },
      animation: {
        shimmer: "shimmer 2.6s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(90deg, #D4AF37 0%, #F5D061 50%, #D4AF37 100%)",
      },
      boxShadow: {
        gold: "0 0 40px rgba(212, 175, 55, 0.25)",
        card: "0 20px 60px -20px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};
