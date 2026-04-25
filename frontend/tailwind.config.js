/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Material You base tokens ──────────────────────────────────────────
        background: "#0b1326",
        primary: "#d2bbff",
        "primary-container": "#7c3aed",
        "on-primary": "#3f008e",
        "on-primary-container": "#ede0ff",
        "primary-fixed-dim": "#d2bbff",
        secondary: "#d3bbff",
        "secondary-container": "#5d03ca",
        "on-secondary-container": "#c7aaff",
        tertiary: "#ffb784",
        "tertiary-container": "#a15100",
        surface: "#0b1326",
        "on-surface": "#dae2fd",
        "on-surface-variant": "#ccc3d8",
        "surface-container": "#171f33",
        "surface-container-low": "#131b2e",
        "surface-container-high": "#222a3d",
        "surface-container-highest": "#2d3449",
        "surface-container-lowest": "#060e20",
        outline: "#958da1",
        "outline-variant": "#4a4455",
        error: "#ffb4ab",
        "on-error": "#690005",

        // ── SkillNest Spec Brand Tokens (Day 4.1 - Quality Required) ─────────
        "brand-background": "#0b1326",
        "primary-dark": "#5d03ca",
        "primary-light": "#ede0ff",
        "success": "#4ade80",
        "success-dim": "#166534",
        "warning": "#fb923c",
        "warning-dim": "#7c2d12",
        "instructor": "#38bdf8",
        "instructor-dim": "#0c4a6e",
        "admin": "#f472b6",
        "admin-dim": "#831843",
      },
      fontFamily: {
        headline: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        "2xl": "0.75rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};
