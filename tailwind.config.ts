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
        ide: {
          dark: "#0f172a",       // Deep Charcoal background
          sidebar: "#1e293b",    // Explorer sidebar
          accent: "#22d3ee",     // Neon Cyan (Selection/Links)
          purple: "#c084fc",     // Neon Purple (Keywords)
          glass: "rgba(30, 41, 59, 0.5)", // The frost effect
        },
      },
      // Optional: Adding a custom blur for the glassmorphism
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'), // Highly recommended for Education.md content
  ],
};

export default config;