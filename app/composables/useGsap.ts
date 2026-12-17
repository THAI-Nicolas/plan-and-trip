const CAN_MOVE = '(prefers-reduced-motion: no-preference)'

export const GSAP_QUERIES = {
  all: CAN_MOVE,
  desktop: `${CAN_MOVE} and (min-width: 64rem)`
}

// Chargé à la demande : seule la OnePage télécharge GSAP
export async function loadGsap() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  gsap.registerPlugin(ScrollTrigger)
  return { gsap, ScrollTrigger }
}

type Gsap = Awaited<ReturnType<typeof loadGsap>>['gsap']

// Anime une section, dont les sélecteurs sont limités à `root`.
// Les animations s'annulent quand la condition d'affichage n'est plus remplie et quand la page se ferme.
export function useGsap(root: Ref<HTMLElement | null>, animate: (gsap: Gsap) => void, query = GSAP_QUERIES.all) {
  let media: gsap.MatchMedia | undefined
  let isActive = true

  onMounted(async () => {
    if (!window.matchMedia(CAN_MOVE).matches) return
    const { gsap } = await loadGsap()
    if (!isActive || !root.value) return
    media = gsap.matchMedia(root.value)
    media.add(query, () => animate(gsap))
  })

  onBeforeUnmount(() => {
    isActive = false
    media?.revert()
  })
}
