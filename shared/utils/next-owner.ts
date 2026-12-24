import type { TripRole } from './permissions'

// Les membres sont rangés du plus ancien au plus récent
export function getNextOwner<Member extends { role: TripRole }>(members: Member[]) {
  return members.find(({ role }) => role === 'editor') ?? members.find(({ role }) => role === 'viewer')
}
