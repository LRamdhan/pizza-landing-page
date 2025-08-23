/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.{html, js}"],
  theme: {
    extend: {
      backgroundImage: {
        'primary': "url(../img/regular-pizza.jpg)",
        'slice': 'url(../img/slice.jpg)',
        'pattern': 'url(../img/pattern.jpg)',
        'map': 'url(../img/map.jpeg)',
        'footer': 'url(../img/footer.jpg)',
        'landing': 'url(../img/pizza-landing.png)'
      },
      boxShadow: {
        'regular': "inset 0 65px 40px rgba(0, 0, 0, 0.799)",
        'slice': 'inset 70px 0 70px rgba(0, 0, 0, 0.692)'
      },
      colors: {
        'acsen': '#F8A22F',
        'acsen-hover' : '#DD9636',
        'pr-text': '#242424',
        'sc-text': '#919191',
        'white-hover': 'rgb(230, 227, 227)',
        'footer': '#B5B5B5'
      },
      fontFamily: {
        'segoe': 'segoe',
        'montserrat': 'montserrat',
        'hobo': 'hobo',
        'baloo': 'baloo',
      },
      screens: {
        'mobile': '888px',
        'large-desktop': '1281px'
      }
    }
  },
  plugins: [],
}
