/** @type {import('tailwindcss').Config} */

import colors from "react-multi-date-picker/plugins/colors";
import { fontFamily } from "tailwindcss/defaultTheme";

function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        tint: {
          700: withOpacity("--color-tint-700"),
          600: withOpacity("--color-tint-600"),
          500: withOpacity("--color-tint-500"),
          400: withOpacity("--color-tint-400"),
          300: withOpacity("--color-tint-300"),
          200: withOpacity("--color-tint-200"),
          100: withOpacity("--color-tint-100"),
        },
        shade: {
          700: withOpacity("--color-shade-700"),
          600: withOpacity("--color-shade-600"),
          500: withOpacity("--color-shade-500"),
          400: withOpacity("--color-shade-400"),
          300: withOpacity("--color-shade-300"),
          200: withOpacity("--color-shade-200"),
          100: withOpacity("--color-shade-100"),
        },
        neutralColor: {
          800: withOpacity("--color-neutral-800"),
          700: withOpacity("--color-neutral-700"),
          600: withOpacity("--color-neutral-600"),
          500: withOpacity("--color-neutral-500"),
          400: withOpacity("--color-neutral-400"),
          300: withOpacity("--color-neutral-300"),
          200: withOpacity("--color-neutral-200"),
          100: withOpacity("--color-neutral-100"),
        },
        mainBlack: withOpacity("--main-black"),
        mainWhite: withOpacity("--main-white"),

        primary: withOpacity("--color-primary"),
        error: withOpacity("--error"),
        errorExtralight: withOpacity("--error-extralight"),
      },
      backgroundImage: {
        desktopFooter: "url('/Images/Footer-desktop.svg')",
        mobileFooter: "url('/Images/Footer-mobile.svg')",
        mobileInfo: "url('/Images/Introduction-mobile.svg')",
        desktopInfo: "url('/Images/about-desktop.svg')",
        slider1: "url('/Images/sliders/mobile-slider1.svg')",
        slider2: "url('/Images/sliders/mobile-slider2.svg')",
        slider3: "url('/Images/sliders/mobile-slider3.svg')",
        slider4: "url('/Images/sliders/mobile-slider4.svg')",
        slider5: "url('/Images/sliders/mobile-slider5.svg')",
        slider6: "url('/Images/sliders/mobile-slider6.svg')",
        mobileElipseGroup: "url('/Images/Rectangle-mobile.svg')",
        desktopElipseGroup: "url('/Images/Rectangle-desktop.svg')",
        spider: "url('/Images/spider.svg')",
        mobileMenu: "url('/Images/mobile-menu/top Frame.jpg')",
      },
      keyframes: {
        zoom: {
          "0%,100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
        },
      },
      animation: {
        zoom: "zoom 10s ease-in-out infinite",
      },
      fontFamily: {
        sans: ["Estedad", ...fontFamily.sans],
      },
    },
  },
  plugins: [],
};
