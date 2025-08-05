import { Environment } from '@/islandis/shared/types'

export interface ClientSecretInput {
  tenantId: string
  clientId: string
  environment: Environment
}
