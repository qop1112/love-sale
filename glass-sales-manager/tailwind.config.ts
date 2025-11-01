import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: { center: true, padding: "1rem" },
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0b0b0b",
          subtle: "#0f0f10",
          glass: "rgba(255,255,255,0.06)",
          border: "rgba(255,255,255,0.14)"
        }
      },
      borderRadius: {
        "2xl": "1.25rem"
      },
      boxShadow: {
        glass: "inset 0 1px 0 rgba(255,255,255,0.06), 0 10px 30px rgba(0,0,0,0.45)"
      },
      backdropBlur: {
        16: "16px"
      }
    }
  },
  plugins: [],
};
export default config;
