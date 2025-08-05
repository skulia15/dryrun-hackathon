import { defineTemplateApi } from '@/islandis/application/types'

export {
  NationalRegistryUserApi,
  UserProfileApi,
  DistrictsApi,
  QualityPhotoApi,
} from '@/islandis/application/types'

export const DoctorsNoteApi = defineTemplateApi({
  action: 'doctorsNote',
})
