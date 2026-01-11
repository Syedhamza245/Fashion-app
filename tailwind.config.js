// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }
// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // आपके दिए गए रंग
        'biscuity-light': '#F5E5D5', // एक उदाहरण biscuity light color
      },
      fontFamily: {
        // हेडिंग्स के लिए कस्टम फ़ॉन्ट
        'clash-display': ['Clash Display', 'sans-serif'],
        'clash-grotesk': ['Clash Grotesk', 'sans-serif'],
        // बाकी कंटेंट के लिए
        'inter': ['Inter', 'sans-serif'],
      },
      // यदि आप इमेज में दिए गए बोल्ड, एजी स्टाइल को 'ब्लैक' या 'एक्सट्रा बोल्ड' हेडिंग्स में चाहते हैं
      fontWeight: {
        'extra-bold': 900,
      }
    },
  },
  plugins: [],
}