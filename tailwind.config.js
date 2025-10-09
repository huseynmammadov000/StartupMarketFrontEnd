/** @type {import('tailwindcss').Config} */

export default {
  
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  //  mode: 'jit',
  darkMode: "class", 
  theme: {
    container: {
      center: true,
      padding: "1rem", // Genel konteyner ayarları
    },
    screens: {
      xs: "450px", // Küçük ekranlar için breakpoint
      sm: "575px", // Orta boyutlu ekranlar için breakpoint
      md: "768px", // Tablet boyutu için breakpoint
      lg: "992px", // Laptop boyutu için breakpoint
      xl: "1200px", // Daha büyük ekranlar için breakpoint
      "2xl": "1400px", // Çok büyük ekranlar için breakpoint
    },
    extend: {
      colors: {
        current: "currentColor", // default color
        transparent: "transparent", // Saydam renk
        white: "#FFFFFF", // Beyaz renk
        black: "#121723", // Koyu siyah renk
        dark: "#1D2430", // Karanlık tema için özel renk
        primary: "#4A6CF7", // Ana renk
        yellow: "#FBB040", // Sarı renk
        "bg-color-dark": "#171C28", // Karanlık tema arkaplan rengi
        "body-color": {
          DEFAULT: "#788293", // Ana metin rengi
          dark: "#959CB1", // Karanlık tema metin rengi
        },
        stroke: {
          stroke: "#E3E8EF", // Hafif gölge efekti rengi
          dark: "#353943", // Karanlık tema için stroke rengi
        },
        gray: {
          ...require("tailwindcss/colors").gray, // Tailwind CSS'in varsayılan gri renklerini alıyoruz
          dark: "#1E232E", // Karanlık tema gri tonu
          light: "#F0F2F9", // Açık gri tonu
        },
      },

      boxShadow: {
        signUp: "0px 5px 10px rgba(4, 10, 34, 0.2)", // Özel kutu gölgesi
        one: "0px 2px 3px rgba(7, 7, 77, 0.05)", // Diğer özel gölgeleme
        two: "0px 5px 10px rgba(6, 8, 15, 0.1)", // İkinci gölge
        three: "0px 5px 15px rgba(6, 8, 15, 0.05)", // Üçüncü gölge
        sticky: "inset 0 -1px 0 0 rgba(0, 0, 0, 0.1)", // Sticky gölge
        "sticky-dark": "inset 0 -1px 0 0 rgba(255, 255, 255, 0.1)", // Karanlık tema sticky gölgesi
        "feature-2": "0px 10px 40px rgba(48, 86, 211, 0.12)", // Özellik 2 için özel gölge
        submit: "0px 5px 20px rgba(4, 10, 34, 0.1)", // Submit gölgesi
        "submit-dark": "0px 5px 20px rgba(4, 10, 34, 0.1)", // Karanlık tema submit gölgesi
        btn: "0px 1px 2px rgba(4, 10, 34, 0.15)", // Buton için gölge
        "btn-hover": "0px 1px 2px rgba(0, 0, 0, 0.15)", // Buton hover gölgesi
        "btn-light": "0px 1px 2px rgba(0, 0, 0, 0.1)", // Buton light gölgesi
      },
      dropShadow: {
        three: "0px 5px 15px rgba(6, 8, 15, 0.05)", // Özel drop-shadow
      },
    },
  },
  plugins: [],
};
