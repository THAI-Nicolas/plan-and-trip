import withNuxt from './.nuxt/eslint.config.mjs'

const noWindowWidth = 'Utilise une classe Tailwind (sm:, lg:) ou matchMedia("(min-width: 64rem)").'

export default withNuxt({
  files: ['app/**/*.{vue,ts}'],
  rules: {
    'vue/no-restricted-class': [
      'error',
      // xl: et 2xl: se déclenchent aux zooms 150 et 125 %. Utilise sm: ou lg:
      '/(^|:)(max-)?2?xl:/',
      // Une taille en pixels ne suit pas l'échelle de l'interface. Les bordures peuvent rester en pixels
      '/^(?!(.*:)?(border|ring|outline|shadow|divide)-).*\\[.*(?<![\\d.])([2-9]|\\d{2,})(\\.\\d+)?px/'
    ],
    'no-restricted-globals': [
      'error',
      { name: 'innerWidth', message: noWindowWidth },
      { name: 'outerWidth', message: noWindowWidth }
    ],
    'no-restricted-properties': [
      'error',
      { property: 'innerWidth', message: noWindowWidth },
      { property: 'outerWidth', message: noWindowWidth }
    ]
  }
})
