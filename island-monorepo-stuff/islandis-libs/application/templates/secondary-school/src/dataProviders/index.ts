import { defineTemplateApi, UserProfileApi } from '@/islandis/application/types'

export type { NationalRegistryUserApi } from '@/islandis/application/types'

export const StudentInfoApi = defineTemplateApi({
  action: 'getStudentInfo',
  externalDataId: 'studentInfo',
  namespace: 'SecondarySchool',
})

export const SchoolsApi = defineTemplateApi({
  action: 'getSchools',
  externalDataId: 'schools',
  namespace: 'SecondarySchool',
})

export const NationalRegistryCustodiansApi = defineTemplateApi({
  action: 'getCustodians',
  externalDataId: 'nationalRegistryCustodians',
  namespace: 'NationalRegistry',
})

export const UserProfileApiWithValidation = UserProfileApi.configure({
  params: {
    validatePhoneNumberIfNotActor: true,
    validateEmailIfNotActor: true,
  },
})
