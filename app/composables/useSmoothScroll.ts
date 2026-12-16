// Défilement fluide à la molette. Un écran tactile garde son défilement naturel.
const CAN_SMOOTH = '(prefers-reduced-motion: no-preference) and (pointer: fine)'

export function useSmoothScroll() {
  let stop: (() => void) | undefined
  let isActive = true

  onMounted(async () => {
    if (!window.matchMedia(CAN_SMOOTH).matches) return
    const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([import('lenis'), loadGsap()])
    if (!isActive) return

    // Une seule horloge pour le défilement et les animations
    const lenis = new Lenis({ anchors: true })
    const update = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    stop = () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  })

  onBeforeUnmount(() => {
    isActive = false
    stop?.()
  })
}
