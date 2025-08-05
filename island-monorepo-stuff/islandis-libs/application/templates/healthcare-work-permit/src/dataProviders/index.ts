import {
  InstitutionNationalIds,
  PaymentCatalogApi,
  defineTemplateApi,
} from '@/islandis/application/types'
import { ApiActions } from '../shared'

export type { UserProfileApi } from '@/islandis/application/types'

export const EmbaettiLandlaeknisPaymentCatalogApi = PaymentCatalogApi.configure(
  {
    params: {
      organizationId: InstitutionNationalIds.EMBAETTI_LANDLAEKNIS,
    },
    externalDataId: 'payment',
  },
)

export const HealtcareLicenesApi = defineTemplateApi({
  action: ApiActions.getMyHealthcareLicenses,
  externalDataId: 'healthcareLicenses',
})

export const ProcessPermitsApi = defineTemplateApi({
  action: ApiActions.processPermits,
  externalDataId: 'permitOptions',
})
