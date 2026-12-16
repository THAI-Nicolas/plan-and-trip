export default defineAppConfig({
  ui: {
    colors: {
      primary: 'navy',
      secondary: 'lagoon',
      error: 'red',
      neutral: 'slate'
    },
    container: {
      base: 'px-5'
    },
    modal: {
      slots: { title: 'text-lg' }
    },
    slideover: {
      slots: { title: 'text-lg' }
    },
    input: {
      variants: {
        variant: { outline: 'ring-primary/60' },
        size: { xl: { base: 'py-2.5 sm:py-3' } }
      }
    },
    formField: {
      slots: { label: 'font-semibold text-highlighted' },
      variants: {
        size: { xl: { root: 'text-sm sm:text-base' } }
      }
    },
    button: {
      variants: {
        size: { xl: { base: 'py-3 text-sm sm:text-base' } }
      }
    },
    authForm: {
      slots: {
        header: 'text-left',
        title: 'text-2xl font-bold sm:text-4xl'
      }
    }
  }
})
