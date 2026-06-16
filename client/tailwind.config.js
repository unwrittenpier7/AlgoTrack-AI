/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff8ff",
          100: "#d7ecff",
          200: "#b8deff",
          300: "#89c9ff",
          400: "#55abf6",
          500: "#318bdd",
          600: "#216db5",
          700: "#1c588f",
          800: "#1d4b76",
          900: "#1f3f61"
        },
        accent: {
          500: "#ff7a18",
          600: "#e76408"
        }
      },
      fontFamily: {
        display: ["Sora", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        panel: "0 18px 55px rgba(8, 24, 48, 0.12)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(49,139,221,0.18), transparent 34%), linear-gradient(135deg, rgba(255,122,24,0.12), transparent 38%)"
      }
    }
  },
  plugins: []
};
