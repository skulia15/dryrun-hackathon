import { ExternalData } from '@/islandis/application/templates/family-matters-core/types'

export const hasChildren = (externalData: ExternalData) => {
  const children = externalData.childrenCustodyInformation?.data
  return children && children.length > 0
}
