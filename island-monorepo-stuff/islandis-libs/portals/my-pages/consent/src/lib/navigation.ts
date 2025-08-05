import type { PortalNavigationItem } from '@/islandis/portals/core'
import { m } from '@/islandis/portals/my-pages/core'

import { ConsentPaths } from './paths'

export const consentNavigation: PortalNavigationItem = {
  name: m.consent,
  path: ConsentPaths.Consent,
}
