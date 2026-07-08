import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#fbf7ef",
        sand: "#efe5d4",
        paper: "#f7f1e6",
        ink: "#25241f",
        muted: "#6e6a5f",
        line: "#d8cbb8",
        moss: "#5f6d55",
        forest: "#33483a",
        clay: "#a96853",
        brick: "#854936",
        graphite: "#2f3430",
        steel: "#6d7872",
        dusk: "#1f2522"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        serif: ["Georgia", "ui-serif", "serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(47, 52, 48, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
