import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */

const spacing = {
  ...Object.fromEntries(
    Array.from({ length: 30 }, (_, i) => [String(i + 1), `${i + 1}rem`]),
  ),
  0.125: "0.125rem",
  0.25: "0.25rem",
  0.5: "0.5rem",
  0.75: "0.75rem",
  1.5: "1.5rem",
  2.5: "2.5rem",
  3.5: "3.5rem",
  4.5: "4.5rem",
  5.5: "5.5rem",
  6.5: "6.5rem",
  7.5: "7.5rem",
  8.5: "8.5rem",
  9.5: "9.5rem",
  10.5: "10.5rem",
};

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      minWidth: spacing,
      fontFamily: {
        sans: ["Inter", "IBM Plex Sans Arabic", "system-ui", "sans-serif"],
        arabic: ["IBM Plex Sans Arabic", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        // Souqly brand (indigo)
        brand: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
          900: "#312E81",
          950: "#1E1B4B",
        },
        primary: "#4F46E5",
        text: "#101828",
        ink: {
          DEFAULT: "#101828",
          soft: "#344054",
          muted: "#667085",
          faint: "#98A2B3",
        },
        line: "#EAECF0",
        canvas: "#F6F7FB",
        secondary: "#f59e0b",
        accent: "#10b981",
        neutral: "#1f2937",
        base: "#f3f4f6",
        danger: "#E5484D",
        success: "#12A150",
        warning: "#F5A524",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)",
        pop: "0 12px 32px -8px rgba(16,24,40,0.18), 0 4px 8px -4px rgba(16,24,40,0.08)",
        brand: "0 8px 20px -6px rgba(79,70,229,0.45)",
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [daisyui],
  // The UI is designed for a light background only; stop daisyUI from switching to its dark theme on dark-mode systems.
  daisyui: { themes: ["light"], darkTheme: "light", logs: false },
};
