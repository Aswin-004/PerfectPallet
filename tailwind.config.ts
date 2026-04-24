import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#FEF3E8",
        cream: "#FFFCF8",
        rose: {
          dust: "#E8A598",
          light: "#F5D5CE",
          pale: "#FDE8E4",
        },
        sage: {
          DEFAULT: "#9DC4B0",
          light: "#C8DDD5",
          pale: "#E4EEEA",
        },
        terracotta: "#C97B5C",
        espresso: "#2D1B13",
        mocha: "#6B3E26",
        peach: "#F0DDD0",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(45, 27, 19, 0.08), 0 1px 4px rgba(45, 27, 19, 0.04)",
        "card-hover": "0 8px 40px rgba(45, 27, 19, 0.14), 0 2px 8px rgba(45, 27, 19, 0.06)",
        btn: "0 2px 8px rgba(201, 123, 92, 0.35)",
        "btn-hover": "0 4px 16px rgba(201, 123, 92, 0.5)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        wiggle: "wiggle 0.4s ease",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-6deg)" },
          "75%": { transform: "rotate(6deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
