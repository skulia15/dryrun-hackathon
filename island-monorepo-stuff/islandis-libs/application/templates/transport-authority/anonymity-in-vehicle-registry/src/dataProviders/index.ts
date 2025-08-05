import { defineTemplateApi } from '@/islandis/application/types'

export {
  NationalRegistryUserApi,
  UserProfileApi,
} from '@/islandis/application/types'

export const AnonymityStatusApi = defineTemplateApi({
  action: 'getAnonymityStatus',
  externalDataId: 'anonymityStatus',
})
