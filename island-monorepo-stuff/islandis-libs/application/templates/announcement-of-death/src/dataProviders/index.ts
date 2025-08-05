import { defineTemplateApi } from '@/islandis/application/types'
export {
  NationalRegistryUserApi,
  UserProfileApi,
  ExistingApplicationApi,
} from '@/islandis/application/types'

export const DeathNoticeApi = defineTemplateApi({
  action: 'deathNotice',
})
