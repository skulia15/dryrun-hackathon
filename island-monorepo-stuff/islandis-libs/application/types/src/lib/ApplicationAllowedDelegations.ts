import { AuthDelegationType } from '@/islandis/shared/types'
import { Features } from '@/islandis/feature-flags'

export type AllowedDelegation = {
  type: AuthDelegationType
  featureFlag?: Features
}
