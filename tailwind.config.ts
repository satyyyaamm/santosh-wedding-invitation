import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        maroon: "#7A1E2C",
        gold: "#D4AF37",
        forest: "#1F3D2B",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        accent: ["var(--font-cinzel)", "Georgia", "serif"],
        body: ["var(--font-playfair)", "Georgia", "serif"],
      },
      backgroundImage: {
        "mandala-fade":
          "radial-gradient(circle at 50% 45%, rgba(212, 175, 55, 0.12) 0%, transparent 58%)",
        "page-aurora":
          "radial-gradient(ellipse 140% 90% at 50% -15%, rgba(212, 175, 55, 0.22) 0%, transparent 52%), radial-gradient(ellipse 70% 55% at 100% 30%, rgba(122, 30, 44, 0.09) 0%, transparent 50%), radial-gradient(ellipse 65% 50% at 0% 70%, rgba(31, 61, 43, 0.08) 0%, transparent 48%)",
        "gold-shimmer":
          "linear-gradient(115deg, transparent 0%, transparent 40%, rgba(212, 175, 55, 0.07) 50%, transparent 60%, transparent 100%)",
      },
      boxShadow: {
        card: "0 18px 45px -20px rgba(122, 30, 44, 0.18)",
        "card-gold":
          "0 0 0 1px rgba(212, 175, 55, 0.55), 0 18px 40px -18px rgba(31, 61, 43, 0.12)",
      },
      animation: {
        "float-soft": "float-soft 8s ease-in-out infinite",
        shimmer: "shimmer 22s ease-in-out infinite",
        "drift-1": "drift-1 32s ease-in-out infinite",
        "drift-2": "drift-2 26s ease-in-out infinite",
        "spin-slower": "spin-slower 85s linear infinite",
        "spin-slower-reverse": "spin-slower-reverse 110s linear infinite",
        "petal-fall": "petal-fall linear infinite",
        "petal-spin": "petal-spin linear infinite",
      },
      keyframes: {
        "float-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 40%" },
          "50%": { backgroundPosition: "100% 60%" },
        },
        "drift-1": {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "50%": { transform: "translate(1.5%, 1%) rotate(0.8deg)" },
        },
        "drift-2": {
          "0%, 100%": { transform: "translate(-1%, 0) rotate(0deg)" },
          "50%": { transform: "translate(1%, -1.2%) rotate(-0.6deg)" },
        },
        "spin-slower": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "spin-slower-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        "petal-fall": {
          "0%": {
            transform:
              "translate3d(var(--petal-x0, 0px), -6vh, 0) rotate(0deg)",
            opacity: "0",
          },
          "14%": { opacity: "0.55" },
          "78%": { opacity: "0.38" },
          "100%": {
            transform:
              "translate3d(var(--petal-x1, 0px), 108vh, 0) rotate(var(--petal-rot, 160deg))",
            opacity: "0",
          },
        },
        "petal-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
