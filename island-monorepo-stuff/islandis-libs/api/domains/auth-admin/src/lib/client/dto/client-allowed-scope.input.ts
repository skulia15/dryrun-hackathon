import { Environment } from '@/islandis/shared/types'

export interface ClientAllowedScopeInput {
  tenantId: string
  clientId: string
  environment: Environment
}
