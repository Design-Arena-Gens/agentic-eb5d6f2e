import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "temple-gold": "#f5c46b",
        "temple-crimson": "#b01a35",
        "temple-amber": "#ffdf8f",
        "temple-obsidian": "#0b0603",
        "temple-bronze": "#915529"
      },
      fontFamily: {
        display: ["Cinzel", "serif"],
        body: ["Outfit", "sans-serif"],
        malayalam: ["Noto Serif Malayalam", "serif"]
      },
      backgroundImage: {
        "temple-gradient": "radial-gradient(circle at top, rgba(245,196,107,0.3), transparent), radial-gradient(circle at 20% 20%, rgba(176,26,53,0.4), transparent), radial-gradient(circle at 80% 30%, rgba(255,223,143,0.25), transparent)"
      },
      boxShadow: {
        auric: "0 0 30px rgba(245,196,107,0.35)",
        ember: "0 0 50px rgba(176,26,53,0.45)"
      },
      keyframes: {
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
          "100%": { transform: "translateY(0px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5", filter: "drop-shadow(0 0 15px rgba(245,196,107,0.35))" },
          "50%": { opacity: "1", filter: "drop-shadow(0 0 35px rgba(176,26,53,0.6))" }
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(20px,-30px,0)" },
          "100%": { transform: "translate3d(-10px,20px,0)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 5s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
