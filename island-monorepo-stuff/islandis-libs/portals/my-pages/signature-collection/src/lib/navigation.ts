import { m } from '@/islandis/portals/my-pages/core'
import { SignatureCollectionPaths } from './paths'
import { PortalNavigationItem } from '@/islandis/portals/core'

export const companySignatureCollectionNavigation: PortalNavigationItem = {
  name: m.signatureCollectionLists,
  searchHide: true,
  path: SignatureCollectionPaths.CompanySignatureCollectionParliamentaryLists,
  icon: {
    icon: 'receipt',
  },
  description: m.signatureCollectionParliamentaryListsCompany,
}
