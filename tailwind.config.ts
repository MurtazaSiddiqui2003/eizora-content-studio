import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#090b10", panel: "#10141d", line: "#202633", electric: "#6385ff" }, boxShadow: { glow: "0 0 40px rgba(99,133,255,.14)" } } },
  plugins: [],
};
export default config;
