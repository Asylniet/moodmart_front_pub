import type { Config } from 'tailwindcss'

const { nextui } = require('@nextui-org/react')

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      maxWidth: {
        'screen-4xl': '1920px',
      },
      fontFamily: {
        sans: ['Raleway', 'sans-serif'],
        serif: ['Mulish', 'sans-serif'],
      },
      colors: {
        primary: '#AB8677',
        black: '#0B0B0B',
        white: '#ffffff',
        green: '#109836',
        neon_green: '#23FF06',
        orange: '#FF6109',
        gold: '#FFD600',
        grey: '#AEAEAE',
        light_grey: '#E0E0E0',
      },
      fontSize: {
        '10px': '10px',
        '16px': '16px',
        '18px': '18px',
        '20px': '20px',
        '22px': '22px',
        '24px': '24px',
        h1: '60px',
        h2: '40px',
        h3: '32px',
        h4: '24px',
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        'semi-bold': '600',
        bold: '700',
      },
    },
  },
  plugins: [nextui],
}
export default config
