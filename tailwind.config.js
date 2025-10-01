module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-light': '#c3aed6', // light purple
        'primary': '#7f53ac', // main purple
        'primary-dark': '#512b81', // dark purple
        'accent': '#e0c3fc', // accent purple
        'background': '#f8f6fc', // minimal light background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [],
};
