// Le voyage de la page affichée, partagé entre l'en-tête et les onglets
export function useTrip() {
  const { id } = useRoute().params
  return useFetch(`/api/trips/${id}`, { key: `trip-${id}` })
}
