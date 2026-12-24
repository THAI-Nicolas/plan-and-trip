// L'élément reste en mémoire après la fermeture : le panneau en a besoin pendant son animation
export function usePanel<T>() {
  const item = shallowRef<T>()
  const isOpen = ref(false)

  function open(target: T) {
    item.value = target
    isOpen.value = true
  }

  return { item, isOpen, open }
}
