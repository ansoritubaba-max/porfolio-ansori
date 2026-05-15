/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#0f172a', // Latar belakang utama (Gelap)
        darkCard: '#1e293b', // Latar belakang kartu/box
        techBlue: '#06b6d4', // Aksen Biru Neon
      }
    },
  },
  plugins: [],
}