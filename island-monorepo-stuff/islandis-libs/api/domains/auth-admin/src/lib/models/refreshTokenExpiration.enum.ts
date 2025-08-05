import { registerEnumType } from '@nestjs/graphql'

import { RefreshTokenExpiration } from '@/islandis/clients/auth/admin-api'

export type { RefreshTokenExpiration } from '@/islandis/clients/auth/admin-api'

registerEnumType(RefreshTokenExpiration, {
  name: 'AuthAdminRefreshTokenExpiration',
})
