import { PortalNavigationItem } from '@/islandis/portals/core'
import { m, searchTagsMessages } from '@/islandis/portals/my-pages/core'

import { DocumentsPaths } from './paths'

export const documentsNavigation: PortalNavigationItem = {
  name: m.documents,
  path: DocumentsPaths.ElectronicDocumentsRoot,
  icon: {
    icon: 'mail',
  },
  searchTags: [
    searchTagsMessages.documentsMail,
    searchTagsMessages.documentsMailTwo,
  ],
  subscribesTo: 'documents',
  description: m.documentsDescription,
}
