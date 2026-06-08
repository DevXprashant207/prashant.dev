import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}",
    "./src/features/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem"
      },
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      colors: {
        background: "#050816",
        surface: "#0B1120",
        primary: "#3B82F6",
        secondary: "#8B5CF6",
        accent: "#06B6D4",
        success: "#10B981",
        foreground: "#FFFFFF",
        muted: "#94A3B8",
        border: "rgba(148, 163, 184, 0.18)",
        glass: "rgba(255, 255, 255, 0.08)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-satoshi)", "var(--font-inter)", "Inter", "sans-serif"]
      },
      borderRadius: {
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px"
      },
      boxShadow: {
        premium: "0 20px 50px rgba(0, 0, 0, 0.5)"
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
