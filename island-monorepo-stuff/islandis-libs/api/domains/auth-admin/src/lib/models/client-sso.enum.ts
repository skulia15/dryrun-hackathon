import { registerEnumType } from '@nestjs/graphql'

import { ClientSso } from '@/islandis/clients/auth/admin-api'

// Re-export so models imports from this file to make sure the registerEnumType is called before model references it.
export type { ClientSso } from '@/islandis/clients/auth/admin-api'

registerEnumType(ClientSso, { name: 'AuthAdminClientSso' })
