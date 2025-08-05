import { defineTemplateApi } from '@/islandis/application/types'
import { ApiActions } from '../shared/constants'

export type { IdentityApi, UserProfileApi } from '@/islandis/application/types'

export const getAoshInputOptionsApi = defineTemplateApi({
  action: ApiActions.getInputOptions,
  externalDataId: 'aoshData',
})
