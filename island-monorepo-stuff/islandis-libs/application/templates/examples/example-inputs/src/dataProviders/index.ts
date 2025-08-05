import { defineTemplateApi } from '@/islandis/application/types'
import { NationalRegistryUserApi } from '@/islandis/application/types'

export interface MyParameterType {
  id: number
}

export const ReferenceDataApi = defineTemplateApi<MyParameterType>({
  action: 'getReferenceData',
  order: 2,
  params: {
    id: 12,
  },
})

export const runsFirst = defineTemplateApi({
  action: 'actionName',
  order: 1, // runs first
})

export const NationalRegistryApi = NationalRegistryUserApi.configure({
  order: 1,
})
