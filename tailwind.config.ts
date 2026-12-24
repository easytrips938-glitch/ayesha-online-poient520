import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { navy: "#071B58", royal: "#123CBA", gold: "#F6C945" } } },
  plugins: []
};
export default config;
