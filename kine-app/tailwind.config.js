/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        body:    ["'DM Sans'", "sans-serif"],
        accent:  ["'Cormorant Garamond'", "serif"],
      },
      colors: {
        sage: {
          50:  "#f4f7f4",
          100: "#e6ede5",
          200: "#cddccb",
          300: "#a8c1a5",
          400: "#7da079",
          500: "#5a8056",
          600: "#456742",
          700: "#385336",
          800: "#2e432d",
          900: "#263726",
        },
        ivory:   "#faf8f3",
        charcoal:"#1a1f1a",
        gold:    "#c9a96e",
        forest:  "#0a130b",
      },
      transitionDuration: {
        400: '400ms',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
