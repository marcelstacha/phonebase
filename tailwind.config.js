/** @type {import('tailwindcss').Config} */
module.exports = {
   future: {
      hoverOnlyWhenSupported: true,
   },
   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
   theme: {
      extend: {
         fontFamily: {
            serif: ["Playfair", "ui-serif", "Georgia", "Cambria", "Times New Roman", "Times", "serif"],
         },
         colors: {
            primary: "#2441ff",
            secondary: "#05176e",
            accent: "#55FF00",
            background: "#f0f0f0",
         },
         transitionDuration: {
            DEFAULT: "220ms",
         },
         screens: {
            "356px": "356px",
         },
      },
   },
   plugins: [],
};
