/** @type {import('tailwindcss').Config} */
export const darkMode = ["class"];
export const content = [
  "./pages/**/*.{ts,tsx}",
  "./components/**/*.{ts,tsx}",
  "./app/**/*.{ts,tsx}",
  "./src/**/*.{ts,tsx}",
];
export const prefix = "";
export const theme = {
  container: {
    center: true,
    padding: "2rem",
    screens: {
      "2xl": "1400px",
    },
  },
  extend: {
    keyframes: {
      "caret-blink": {
        "0%,70%,100%": { opacity: "1" },
        "20%,50%": { opacity: "0" },
      },
      "accordion-down": {
        from: { height: "0" },
        to: { height: "var(--radix-accordion-content-height)" },
      },
      backgroundImage: {
        ticketBg: "url('/ticket-bg.png')",
      },
      "accordion-up": {
        from: { height: "var(--radix-accordion-content-height)" },
        to: { height: "0" },
      },
      loadingTix: {
        "0%, 100%": {
          transform: "translateY(-25%)",
          animationTimingFunction: "cubic-bezier(0.8, 0, 1, 1)",
        },
        "50%": {
          transform: "none",
          animationTimingFunction: "cubic-bezier(0, 0, 0.2, 1)",
        },
      },
    },
    animation: {
      "accordion-down": "accordion-down 0.2s ease-out",
      "accordion-up": "accordion-up 0.2s ease-out",
      loadingTix: "loadingTix 1s infinite",
      "caret-blink": "caret-blink 1.25s ease-out infinite",
    },
    fontFamily: {
      jolly_lodger: ["Jolly Lodger", "system-ui"],
      rajdhani: ["Rajdhani", "sans-serif"],
      montserrat: ["Montserrat", "sans-serif"],
      poppins: ["Poppins", "sans-serif"],
      sansation: ["Sansation", "sans-serif"],
      rubik: ["Rubik", "sans-serif"],
      space_grotesk: ["Space Grotesk", "sans-serif"],
    },
    colors: {
      primary: {
        300: "#8200FF",
        250: "#be7aff",
        200: "#D55FE8",
        100: "#D9D9D9",
      },
      textcolor: { 1: "#fff4fb", 2: "#b68c76", 3: "#FCC6BC", 4: "#272727" },
    },
  },
};
export const plugins = [require("tailwindcss-animate")];
