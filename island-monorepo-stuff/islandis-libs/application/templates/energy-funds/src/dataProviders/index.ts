import { defineTemplateApi } from '@/islandis/application/types'

export type { IdentityApi } from '@/islandis/application/types'

export const CurrentVehiclesApi = defineTemplateApi({
  action: 'getCurrentVehiclesWithDetails',
  externalDataId: 'currentVehicles',
})

export const UserProfileApi = defineTemplateApi({
  action: 'userProfile',
  externalDataId: 'userProfile',
  namespace: 'UserProfile',
  params: {
    validateBankInformation: true,
  },
})
