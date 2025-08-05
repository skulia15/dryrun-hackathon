import { defineTemplateApi } from '@/islandis/application/types'

export {
  NationalRegistryUserApi,
  UserProfileApi,
  TeachersApi,
} from '@/islandis/application/types'

export const CurrentInstructorApi = defineTemplateApi({
  action: 'getCurrentInstructor',
  externalDataId: 'currentInstructor',
})
