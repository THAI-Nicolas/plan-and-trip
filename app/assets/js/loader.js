// Copié tel quel dans l'en-tête de la page, pour démarrer avant le reste du JavaScript.
// En JavaScript et sans import, car ce fichier n'est pas compilé.
(function startLoader() {
  const MIN_VISIBLE = 1100
  const MAX_VISIBLE = 2000
  const LEAVE_DURATION = 700
  const ENTRANCE_DURATION = 1500

  const root = document.documentElement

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

  root.dataset.loader = 'on'
  let visibleAt = 0

  const timer = setInterval(() => {
    const now = performance.now()
    const photo = document.querySelector('[data-photo] img')
    const isReady = !!photo?.complete && document.fonts.status === 'loaded'

    // Le navigateur n'affiche rien avant les feuilles de style : le temps compte à partir de là
    if (!visibleAt) {
      const styles = [...document.querySelectorAll('link[rel="stylesheet"]')]
      if (photo && styles.every(style => style.sheet)) visibleAt = now
      return
    }

    // Le temps que le logo s'assemble en entier
    if ((isReady && now - visibleAt >= MIN_VISIBLE) || now - visibleAt >= MAX_VISIBLE) {
      clearInterval(timer)
      root.dataset.loader = 'leaving'
      setTimeout(() => delete root.dataset.loader, LEAVE_DURATION)

      // Le titre entre quand le rideau le découvre, pas derrière lui
      root.style.setProperty('--entrance-delay', '0.4s')
      setTimeout(() => root.style.removeProperty('--entrance-delay'), ENTRANCE_DURATION)
    }
  }, 50)
})()
