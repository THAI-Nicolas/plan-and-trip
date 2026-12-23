// Écran de chargement de l'accueil. Copié tel quel dans l'en-tête de la page, pour démarrer avant le reste du JavaScript.
// En JavaScript et sans import, car ce fichier n'est pas compilé.
(function startLoader() {
  const COVER = 'cubic-bezier(0.76, 0, 0.18, 1)'
  const SETTLE = 'cubic-bezier(0.16, 1, 0.3, 1)'
  const LOGO_DURATION = 700
  const FADE_DURATION = 260
  // Sécurité : la page ne reste jamais cachée plus longtemps
  const MAX_DURATION = 6000
  const SKIP_EVENTS = ['wheel', 'touchmove', 'pointerdown', 'keydown']

  const root = document.documentElement
  let isFinished = false

  // Une seule fois par session. Sans accès au stockage, pas d'écran de chargement.
  function isFirstVisit() {
    try {
      const isFirst = !sessionStorage.getItem('accueil-vu')
      sessionStorage.setItem('accueil-vu', 'oui')
      return isFirst
    } catch {
      return false
    }
  }

  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches || !isFirstVisit()) return

  const wait = duration => new Promise(resolve => setTimeout(resolve, duration))

  // Lance la même animation sur plusieurs éléments, l'un après l'autre
  function animateEach(elements, getKeyframes, { stagger, ...options }) {
    return Promise.all([...elements].map((element, i) =>
      element.animate(getKeyframes(element), { fill: 'both', ...options, delay: (options.delay ?? 0) + i * stagger }).finished))
  }

  // Le navigateur n'affiche l'écran qu'une fois les feuilles de style reçues
  async function waitForScreen() {
    for (;;) {
      const screen = document.querySelector('[data-loader-screen]')
      if (screen && getComputedStyle(screen).display !== 'none' && document.querySelector('[data-tile]')) return screen
      await wait(16)
    }
  }

  async function finish() {
    if (isFinished) return
    isFinished = true
    SKIP_EVENTS.forEach(name => removeEventListener(name, finish))
    // Les vrais blocs de la mosaïque réapparaissent sous l'écran, qui s'efface
    root.dataset.loader = 'leaving'
    document.querySelector('[data-loader-screen]')?.animate({ opacity: [1, 0] }, { duration: FADE_DURATION, fill: 'forwards' })
    await wait(FADE_DURATION)
    delete root.dataset.loader
  }

  // Du rectangle du bloc à celui du même membre dans la mosaïque
  function moveToTile(block) {
    const from = block.getBoundingClientRect()
    const to = document.querySelector(`[data-tile="${block.dataset.block}"]`).getBoundingClientRect()
    return {
      transform: [
        'none',
        `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`
      ]
    }
  }

  async function play() {
    const screen = await waitForScreen()
    const blocks = [...screen.querySelectorAll('[data-block]')]
      .sort((a, b) => a.offsetLeft - b.offsetLeft || a.offsetTop - b.offsetTop)
    const names = blocks.map(block => block.firstElementChild)

    animateEach(screen.querySelectorAll('[data-part]'), () => ({ transform: ['translateY(115%)', 'none'] }), { duration: 650, stagger: 90, easing: SETTLE })
    await Promise.all([wait(LOGO_DURATION), Promise.race([document.fonts.ready, wait(LOGO_DURATION * 2)])])
    if (isFinished) return

    // Les quatre blocs recouvrent le logo
    animateEach(names, () => ({ opacity: [0, 1], transform: ['translateY(60%)', 'none'] }), { duration: 520, delay: 260, stagger: 80, easing: SETTLE })
    await animateEach(blocks, () => ({ translate: ['none'] }), { duration: 560, stagger: 80, easing: COVER })
    await wait(140)
    if (isFinished) return

    // Puis chacun rejoint sa place, pendant que le titre arrive
    screen.querySelector('[data-loader-cover]').style.visibility = 'hidden'
    animateEach(names, () => ({ opacity: [1, 0] }), { duration: 120, stagger: 0 })
    document.querySelector('h1').animate({ opacity: [0, 1], transform: ['translateY(1.5rem)', 'none'] }, { duration: 700, delay: 420, easing: SETTLE, fill: 'backwards' })
    await animateEach(blocks, moveToTile, { duration: 820, stagger: 45, easing: COVER })
  }

  root.dataset.loader = 'on'
  // Un geste suffit pour passer
  SKIP_EVENTS.forEach(name => addEventListener(name, finish, { passive: true }))
  Promise.race([play(), wait(MAX_DURATION)]).then(finish, finish)
})()
