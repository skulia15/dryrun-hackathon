import { defineTemplateApi } from '@/islandis/application/types'

export type { IdentityApi, UserProfileApi } from '@/islandis/application/types'

export const MachinesApi = defineTemplateApi({
  action: 'getMachines',
  externalDataId: 'machinesList',
})
