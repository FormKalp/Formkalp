/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        fk: {
          charcoal: '#11110f',
          surface: '#27292b',
          stone: '#b8afa0',
          paper: '#eeeae2',
          soft: '#c9c3b8',
          accent: '#c05a50',
          ink: '#f0f0ed',
          darkBg: '#1d1e1d',
          darkPanel: '#292a28',
          darkRaised: '#343532',
          lightBg: '#efede7',
          lightPanel: '#f6f4ee',
          lightRaised: '#e4e1d9',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Iowan Old Style', 'Palatino Linotype', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
};
