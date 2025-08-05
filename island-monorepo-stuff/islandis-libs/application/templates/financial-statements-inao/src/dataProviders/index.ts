import { defineTemplateApi } from '@/islandis/application/types'
import { UserProfileApi } from '@/islandis/application/types'

export {
  NationalRegistryUserApi,
  IdentityApi as IndentityApiProvider,
} from '@/islandis/application/types'
export const CurrentUserTypeProvider = defineTemplateApi({
  action: 'getUserType',
  externalDataId: 'currentUserType',
})
export const UserInfoApi = UserProfileApi.configure({
  params: {
    catchMock: true,
  },
})
