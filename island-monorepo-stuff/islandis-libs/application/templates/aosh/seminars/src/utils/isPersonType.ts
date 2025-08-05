import { getValueViaPath } from '@/islandis/application/core'
import { ExternalData } from '@/islandis/application/types'

export const isPersonType = (externalData: ExternalData) => {
  return (
    getValueViaPath<string>(externalData, 'identity.data.type') === 'person'
  )
}
