export function useTrips() {
  return useFetch('/api/trips', { key: 'trips' })
}
