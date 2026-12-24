// Sur écran tactile, 44px de haut minimum. Les tailles xs et sm restent petites.
const touchHeight = 'pointer-coarse:min-h-11'
const touchItem = { item: 'pointer-coarse:py-3' }

const field = {
  variants: {
    variant: { outline: 'ring-primary/60' },
    size: {
      md: { base: touchHeight },
      lg: { base: touchHeight },
      xl: { base: 'py-2.5 sm:py-3' }
    }
  }
}

export default defineAppConfig({
  ui: {
    colors: {
      primary: 'ink',
      secondary: 'ink',
      error: 'red',
      neutral: 'ink'
    },
    container: {
      base: 'px-5'
    },
    header: {
      slots: { root: 'bg-default backdrop-blur-none' }
    },
    modal: {
      slots: { title: 'text-lg' }
    },
    slideover: {
      slots: {
        title: 'text-lg',
        header: 'px-5',
        body: 'px-5',
        footer: 'px-5',
        close: 'pointer-coarse:top-2.5 pointer-coarse:end-2'
      }
    },
    input: field,
    textarea: field,
    inputDate: field,
    inputTime: field,
    select: { ...field, slots: touchItem },
    selectMenu: { ...field, slots: touchItem },
    inputMenu: { ...field, slots: touchItem },
    dropdownMenu: { slots: { ...touchItem, itemDescription: 'font-normal' } },
    checkbox: {
      slots: { base: 'ring-primary/60' }
    },
    radioGroup: {
      slots: { base: 'ring-primary/60' }
    },
    formField: {
      slots: { label: 'font-semibold text-highlighted' },
      variants: {
        size: { xl: { root: 'text-sm sm:text-base', help: 'text-sm', error: 'text-sm' } }
      }
    },
    button: {
      slots: { base: 'rounded-full font-semibold' },
      variants: {
        size: {
          md: { base: ['px-4', touchHeight] },
          lg: { base: ['px-5', touchHeight] },
          xl: { base: 'px-6 py-3 text-sm sm:text-base' }
        }
      },
      compoundVariants: [
        { square: true, size: ['md', 'lg', 'xl'], class: 'justify-center pointer-coarse:min-h-11 pointer-coarse:min-w-11' }
      ]
    },
    tabs: {
      // Le gris par défaut des onglets inactifs est trop pâle (4,35:1)
      slots: { trigger: 'rounded-full data-[state=inactive]:text-default' },
      variants: {
        variant: { pill: { list: 'rounded-full', indicator: 'rounded-full' } },
        size: { md: { trigger: touchHeight } }
      }
    },
    navigationMenu: {
      slots: { link: 'before:rounded-full' }
    },
    avatar: {
      variants: {
        color: { neutral: { fallback: 'font-semibold text-primary' } },
        size: { md: { root: 'text-sm' } }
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
