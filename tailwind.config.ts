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
        canvas: "var(--bg-canvas)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        inverted: "var(--text-inverted)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          subtle: "var(--accent-subtle)",
          border: "var(--accent-border)",
        },
        glass: {
          DEFAULT: "var(--glass-bg)",
          hover: "var(--glass-bg-hover)",
          solid: "var(--glass-solid)",
          border: "var(--glass-border)",
          "border-hover": "var(--glass-border-hover)",
          ring: "var(--glass-ring)",
          subtle: "var(--glass-subtle)",
          "subtle-hover": "var(--glass-subtle-hover)",
        },
        surface: {
          subtle: "var(--glass-subtle)",
          card: "var(--card-sub-bg)",
          "card-border": "var(--card-sub-border)",
          divider: "var(--divider)",
          input: "var(--input-bg)",
          "input-focus": "var(--input-bg-focus)",
          "input-border": "var(--input-border)",
          overlay: "var(--backdrop-overlay)",
        },
        btn: {
          "primary-bg": "var(--btn-primary-bg)",
          "primary-text": "var(--btn-primary-text)",
          "primary-hover": "var(--btn-primary-hover)",
          "secondary-bg": "var(--btn-secondary-bg)",
          "secondary-text": "var(--btn-secondary-text)",
          "secondary-hover": "var(--btn-secondary-hover)",
          "secondary-border": "var(--btn-secondary-border)",
        },
        badge: {
          "blue-bg": "var(--badge-blue-bg)",
          "blue-text": "var(--badge-blue-text)",
          "blue-border": "var(--badge-blue-border)",
          "purple-bg": "var(--badge-purple-bg)",
          "purple-text": "var(--badge-purple-text)",
          "purple-border": "var(--badge-purple-border)",
          "emerald-bg": "var(--badge-emerald-bg)",
          "emerald-text": "var(--badge-emerald-text)",
          "emerald-border": "var(--badge-emerald-border)",
          "amber-bg": "var(--badge-amber-bg)",
          "amber-text": "var(--badge-amber-text)",
          "amber-border": "var(--badge-amber-border)",
          "rose-bg": "var(--badge-rose-bg)",
          "rose-text": "var(--badge-rose-text)",
          "rose-border": "var(--badge-rose-border)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
