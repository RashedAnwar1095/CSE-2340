export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pine: '#143D37',
        jade: '#21736A',
        lagoon: '#29827D',
        seafoam: '#4AA294',
        verdigris: '#5AB3AC',
        mint: '#6ED5B6',
        sage: '#C4DCAC',
        olive: '#767459',
        ochre: '#BF7E43',
        copper: '#B86238',
        canvas: '#081A17',
        abyss: '#081A17',
        ink: '#E6F2EA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        editorial: ['Newsreader', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
