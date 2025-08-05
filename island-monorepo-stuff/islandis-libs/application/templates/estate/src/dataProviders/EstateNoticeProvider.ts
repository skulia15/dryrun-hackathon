import { defineTemplateApi } from '@/islandis/application/types'
export {
  NationalRegistryUserApi,
  UserProfileApi,
  ExistingApplicationApi,
} from '@/islandis/application/types'

export const EstateApi = defineTemplateApi({
  action: 'estateProvider',
  shouldPersistToExternalData: false,
})

export const EstateOnEntryApi = defineTemplateApi({
  action: 'syslumennOnEntry',
  shouldPersistToExternalData: true,
})
