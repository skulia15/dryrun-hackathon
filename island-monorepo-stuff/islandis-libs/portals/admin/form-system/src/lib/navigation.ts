import { PortalNavigationItem } from '@/islandis/portals/core'
import { FormSystemPaths } from './paths'
import { m } from '@/islandis/form-system/ui'

export const formSystemNavigation: PortalNavigationItem = {
  name: m.rootName,
  icon: {
    icon: 'settings',
  },
  description: m.rootName,
  path: FormSystemPaths.FormSystemRoot,
  children: [
    {
      name: m.rootName,
      path: FormSystemPaths.Form,
      activeIfExact: true,
    },
    {
      name: m.rootName,
      path: FormSystemPaths.FormApplications,
      activeIfExact: true,
    },
    {
      name: m.rootName,
      path: FormSystemPaths.Admin,
      activeIfExact: true,
    },
    {
      name: m.rootName,
      path: FormSystemPaths.Applications,
      activeIfExact: true,
    },
  ],
}
