const REFRESH_INTERVAL_MS = 30_000

// Relance la lecture toutes les 30 secondes et au retour sur l'onglet, jamais quand il est caché
export function useRegularRefresh(refresh: () => Promise<void>) {
  let timer: ReturnType<typeof setInterval> | undefined

  function refreshIfVisible() {
    // Un échec passager est sans conséquence : la prochaine lecture le rattrape
    if (document.visibilityState === 'visible') refresh().catch(() => {})
  }

  onMounted(() => {
    timer = setInterval(refreshIfVisible, REFRESH_INTERVAL_MS)
    document.addEventListener('visibilitychange', refreshIfVisible)
  })
  onBeforeUnmount(() => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', refreshIfVisible)
  })
}
