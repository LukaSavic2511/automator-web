import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          0:   "#07080A",
          50:  "#0A0B0D",
          100: "#0E0F12",
          200: "#141619",
          300: "#1C1F24",
          400: "#22262D",
          500: "#2A2F37",
        },
        fog: {
          100: "#F5F6F7",
          300: "#C9CBD1",
          500: "#9AA0AA",
          600: "#7B8088",
          700: "#585C63",
        },
        brand: {
          400: "#4C7DFF",
          500: "#2563EB",
          600: "#1E51D0",
          700: "#1A46B5",
        },
      },
      fontFamily: {
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
