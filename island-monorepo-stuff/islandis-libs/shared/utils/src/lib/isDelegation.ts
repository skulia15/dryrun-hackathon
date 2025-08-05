import { BffUser } from '@/islandis/shared/types'

export const checkDelegation = (user: BffUser) => {
  return Boolean(user.profile?.actor)
}
