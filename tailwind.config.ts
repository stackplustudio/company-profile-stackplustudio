import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import animate from "tailwindcss-animate";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: {
          DEFAULT: "#315EFF",
          dark: "#2448CE",
        },
        secondary: "#F2F1EC",
        background: "#090A0D",
        surface: "#111318",
        "surface-alt": "#181A20",
        line: "#2B2D34",
        ink: {
          DEFAULT: "#24262D",
          dark: "#090A0D",
        },
        accent: {
          DEFAULT: "#D8F76A",
          dark: "#B9D94E",
          soft: "#29311D",
        },
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "marquee-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-x-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        marquee: "marquee 20s linear infinite",
        "marquee-x": "marquee-x 40s linear infinite",
        "marquee-x-reverse": "marquee-x-reverse 40s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [
    animate,
    plugin(({ addUtilities, addComponents }) => {
      addComponents({
        ".card-hover": {
          transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 16px 32px -12px rgb(0 83 241 / 0.2)",
            borderColor: "rgb(0 83 241 / 0.3)",
          },
        },
      });
      addUtilities({
        ".hide-scrollbar": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
        },
        ".hide-scrollbar::-webkit-scrollbar": {
          display: "none",
        },
      });
    }),
  ],
};
export default config;
