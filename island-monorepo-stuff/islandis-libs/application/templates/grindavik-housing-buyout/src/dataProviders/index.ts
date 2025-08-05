import { defineTemplateApi } from '@/islandis/application/types'

export {
  NationalRegistryUserApi,
  UserProfileApi,
} from '@/islandis/application/types'

export const checkResidence = defineTemplateApi({
  action: 'checkResidence',
  order: 0,
  throwOnError: true,
})

export const grindaVikHousing = defineTemplateApi({
  action: 'getGrindavikHousing',
  order: 1,
})
