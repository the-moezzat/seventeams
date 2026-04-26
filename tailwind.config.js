import {nextui} from '@nextui-org/react'
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{svelte,js,ts,jsx,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily:{
        'poppins': ['Poppins', 'sans-serif'],
        'cairo' : ['Poppins', 'sans-serif']
      },
      backgroundImage: {
        "primary-gradient" : "linear-gradient(90deg, #0F0A18 -50.62%, rgba(79, 41, 181, 0.87) 92.05%)",
        "disconnected-gradient" : "linear-gradient(90deg, #E7EBE8 -147.49%, rgba(74, 84, 75, 0.87) 91.85%)",
        "screen-shot-gradient" : "linear-gradient(70deg, #2BBFF6 26.24%, #09ADE5 88.6%)",
        "video-gradient" : "linear-gradient(72deg, #F16C98 19.29%, #DB4771 84.88%)",
        'disabled': 'linear-gradient(90deg, #E7EBE8 -147.49%, rgba(74, 84, 75, 0.87) 91.85%)'
      },
      colors: {
        "primary": "#4F29B5",
        "secondary-light": "#42464B",
        "secondary" : "#5555555c",
        "success" : "#3D1A7A",
        "error" : "#FF1F64",
        "disconnected" : "#DFEBE1",
        "subtext" : "#A5A5A5",
        "text-black" : "#122333",
        "light-bg" : "#FDFDFE",
        "primary-dark" : "#252A33",
        "dark-bg" : "#2E3643",
        "dark-item" : "#1F242D",
      }
    },
  },
  darkMode: "class",
  plugins: [nextui({
    themes:{
      light: {
        colors: {
          "primary" : {
            foreground: "#FFFFFF",
            background: "#4F29B5",
          },
          "danger":{
            foreground: "#FFFFFF",
            background: "#FF1F64"
          }
        }
      },
      dark:{
        colors: {
          "primary" : {
            foreground: "#FFFFFF",
            background: "#4F29B5",
          },
          "danger":{
            foreground: "#FFFFFF",
            background: "#FF1F64"
          }
        }
      }
    }
  })]
}