const DAY = 24 * 60 * 60 * 1000

function addDays(day: string, count: number) {
  return new Date(Date.parse(day) + count * DAY).toISOString().slice(0, 10)
}

// Les étapes se suivent : on arrive à la prochaine le jour où on quitte la précédente
export function getStays(startsOn: string, nights: number[]) {
  let arrival = startsOn
  return nights.map((count) => {
    const stay = { arrival, departure: addDays(arrival, count) }
    arrival = stay.departure
    return stay
  })
}
