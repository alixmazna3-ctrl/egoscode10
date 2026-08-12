/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'egos-dark': '#050510',
        'egos-navy': '#0a0d1f',
        'egos-cyan': '#00d4ff',
        'egos-blue': '#0066ff',
        'egos-purple': '#7b2fff',
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        grotesk: ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
