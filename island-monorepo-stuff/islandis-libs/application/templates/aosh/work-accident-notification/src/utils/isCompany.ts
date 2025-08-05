import { getValueViaPath } from '@/islandis/application/core'
import { ExternalData } from '@/islandis/application/types'

export const isCompany = (externalData: ExternalData) => {
  const type = getValueViaPath<string>(externalData, 'identity.data.type')
  return type === 'company'
}
