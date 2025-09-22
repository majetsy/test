import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        black: "#101318",
        primary: "#0A1225",
        system: "#F5F5FA",
        yellow: "#FFC908",
        secondary: "#6F7381",
        tertiary: "#ABAFBD",
        green: "#65C466",
        red: "#EB4D3D"
      },
    },
  },
  plugins: [],
};
export default config;
