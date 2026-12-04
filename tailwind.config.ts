import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#12385B",
          dark: "#0C2640",
          light: "#1C4D7A",
        },
        brand: {
          blue: "#2F8FCC",
          "blue-hover": "#2378AF",
          "blue-soft": "#E9F4FC",
          yellow: "#F4B62E",
          "yellow-hover": "#E2A318",
          "yellow-soft": "#FEF6DF",
        },
        surface: {
          bg: "#F7FAFE",
          card: "#FFFFFF",
          subtle: "#F0F5FA",
        },
        ink: {
          DEFAULT: "#172B3A",
          muted: "#5E7182",
        },
        line: {
          DEFAULT: "#E3EAF1",
          strong: "#CBD8E5",
        },
      },
      fontFamily: {
        sans: ["Vazirmatn", "Tahoma", "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 12px rgba(18, 56, 91, 0.05)",
        card: "0 6px 24px rgba(18, 56, 91, 0.07)",
        elevated: "0 14px 36px rgba(18, 56, 91, 0.12)",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
      },
    },
  },
  plugins: [],
};

export default config;
