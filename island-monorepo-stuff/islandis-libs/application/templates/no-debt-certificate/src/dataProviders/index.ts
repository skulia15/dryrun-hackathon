import { defineTemplateApi } from '@/islandis/application/types'

export const NoDebtCertificateApi = defineTemplateApi({
  action: 'getDebtLessCertificate',
  externalDataId: 'noDebtCertificate',
})
