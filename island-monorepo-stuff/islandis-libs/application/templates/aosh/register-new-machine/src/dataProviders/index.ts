import { defineTemplateApi } from '@/islandis/application/types'

export type { IdentityApi, UserProfileApi } from '@/islandis/application/types'

export const MachineTypesApi = defineTemplateApi({
  action: 'getMachineTypes',
  externalDataId: 'machineTypes',
})

export const MachineParentCategoriesApi = defineTemplateApi({
  action: 'getMachineParentCategories',
  externalDataId: 'machineParentCategories',
})
