import { defineTemplateApi } from '@/islandis/application/types'

export {
  NationalRegistryUserApi,
  UserProfileApi,
  IdentityApi,
} from '@/islandis/application/types'

export const PaymentPlanPrerequisitesApi = defineTemplateApi({
  action: 'paymentPlanPrerequisites',
})
