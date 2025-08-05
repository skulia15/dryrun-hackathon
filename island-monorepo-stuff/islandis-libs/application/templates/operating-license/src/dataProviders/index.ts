import {
  defineTemplateApi,
  InstitutionNationalIds,
  PaymentCatalogApi,
} from '@/islandis/application/types'

export type { UserProfileApi } from '@/islandis/application/types'

export const CriminalRecordApi = defineTemplateApi({
  action: 'criminalRecord',
  externalDataId: 'criminalRecord',
})

export const NoDebtCertificateApi = defineTemplateApi({
  action: 'debtLessCertificate',
  externalDataId: 'debtStatus',
})
export const JudicialAdministrationApi = defineTemplateApi({
  action: 'courtBankruptcyCert',
  externalDataId: 'courtBankruptcyCert',
})

export const SyslumadurPaymentCatalogApi = PaymentCatalogApi.configure({
  params: {
    organizationId: InstitutionNationalIds.SYSLUMENN,
  },
  externalDataId: 'payment',
})
