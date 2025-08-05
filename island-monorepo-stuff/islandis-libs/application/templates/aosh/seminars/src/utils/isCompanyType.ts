import { getValueViaPath } from '@/islandis/application/core'
import { ExternalData } from '@/islandis/application/types'
import { IndividualOrCompany } from '../shared/types'

export const isCompanyType = (externalData: ExternalData) => {
  return (
    getValueViaPath<string>(externalData, 'identity.data.type') ===
    IndividualOrCompany.company
  )
}
