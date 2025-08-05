import { defineTemplateApi } from '@/islandis/application/types'
import { UserProfileApi } from '@/islandis/application/types'
import { IdentityApi } from '@/islandis/application/types'
export type { NationalRegistryUserApi } from '@/islandis/application/types'

export const CurrentUserTypeProvider = defineTemplateApi({
  action: 'getUserType',
  externalDataId: 'currentUserType',
})

export const UserInfoApi = UserProfileApi.configure({
  params: {
    catchMock: true,
  },
})

export const IdentityApiProvider = IdentityApi.configure({
  params: {
    includeActorInfo: true,
  },
})
