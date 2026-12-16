// Copié tel quel dans l'en-tête de la page, pour démarrer avant le reste du JavaScript.
// En JavaScript et sans import, car ce fichier n'est pas compilé.
(function startLoader() {
  const SHOW_AFTER = 300
  const MIN_VISIBLE = 500
  const MAX_WAIT = 2000
  const LEAVE_DURATION = 700
  const ENTRANCE_DURATION = 1500

  const root = document.documentElement
  const start = performance.now()

  // Une seule fois par visite. Sans accès au stockage, pas d'écran de chargement.
  function isFirstVisit() {
    try {
      const isFirst = !sessionStorage.getItem('accueil-vu')
      sessionStorage.setItem('accueil-vu', 'oui')
      return isFirst
    } catch {
      return false
    }
  }

  if (!isFirstVisit() || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let shownAt = 0

  const timer = setInterval(() => {
    const now = performance.now()
    const photo = document.querySelector('[data-photo] img')
    const isReady = !!photo?.complete && document.fonts.status === 'loaded'

    if (!shownAt) {
      if (isReady) {
        clearInterval(timer)
      } else if (now - start >= SHOW_AFTER) {
        shownAt = now
        root.dataset.loader = 'on'
      }
      return
    }

    // Le logo reste un minimum, sinon l'écran clignote
    if ((isReady && now - shownAt >= MIN_VISIBLE) || now - start >= MAX_WAIT) {
      clearInterval(timer)
      root.dataset.loader = 'leaving'
      setTimeout(() => delete root.dataset.loader, LEAVE_DURATION)

      // Le titre entre quand le rideau le découvre, pas derrière lui
      root.style.setProperty('--entrance-delay', '0.4s')
      setTimeout(() => root.style.removeProperty('--entrance-delay'), ENTRANCE_DURATION)
    }
  }, 50)
})()
