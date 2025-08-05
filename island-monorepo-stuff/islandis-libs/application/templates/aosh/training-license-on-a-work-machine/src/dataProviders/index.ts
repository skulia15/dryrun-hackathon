import { defineTemplateApi, UserProfileApi } from '@/islandis/application/types'

export type { IdentityApi } from '@/islandis/application/types'

export const LicensesApi = defineTemplateApi({
  action: 'getLicenses',
  externalDataId: 'licenses',
})

export const RegistrationNumberPrefixApi = defineTemplateApi({
  action: 'getSubCategories',
  externalDataId: 'subCategories',
})

export const UserProfileApiWithValidation = UserProfileApi.configure({
  params: {
    validatePhoneNumberIfNotActor: true,
    validateEmailIfNotActor: true,
  },
})
