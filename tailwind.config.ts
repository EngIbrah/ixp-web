import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#080F33",
          900: "#0B1440",
          800: "#0F1B52",
          700: "#142465",
        },
        brand: {
          blue: "#2457FF",
          blueLight: "#3E8CFF", 
          sky: "#38BDF8",
          green: "#16A34A",
        },
        ink: {
          900: "#0F172A",
          600: "#475569",
          400: "#94A3B8",
        },
        surface: {
          light: "#F7F9FF",
          border: "#DCE7FB",
        },
      },
      fontFamily: {
        sans: ['"Open Sans"', "Arial", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #0B1440 0%, #1B4FE0 55%, #38BDF8 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, #0F1B52 0%, #2457FF 100%)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      maxWidth: {
        content: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
