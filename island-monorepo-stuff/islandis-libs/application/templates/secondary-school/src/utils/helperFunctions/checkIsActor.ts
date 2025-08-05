import { BffUser } from '@/islandis/shared/types'
import { checkDelegation } from '@/islandis/shared/utils'

export const checkIsActor = (user: BffUser | null): boolean => {
  return user ? checkDelegation(user) : false
}
