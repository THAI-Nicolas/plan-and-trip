export default defineAppConfig({
  ui: {
    colors: {
      primary: 'navy',
      secondary: 'lagoon',
      error: 'red',
      neutral: 'slate'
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
        size: { xl: { base: 'py-3' } }
      }
    },
    formField: {
      slots: { label: 'font-semibold text-highlighted' }
    },
    button: {
      variants: {
        size: { xl: { base: 'py-3' } }
      }
    },
    authForm: {
      slots: {
        header: 'text-left',
        title: 'text-3xl font-bold sm:text-4xl'
      }
    }
  }
})
