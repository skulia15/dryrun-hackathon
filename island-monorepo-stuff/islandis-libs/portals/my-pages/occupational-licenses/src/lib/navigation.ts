import { PortalNavigationItem } from '@/islandis/portals/core'
import { m, searchTagsMessages as s } from '@/islandis/portals/my-pages/core'
import { OccupationalLicensesPaths } from './paths'

export const occupationalLicensesNavigation: PortalNavigationItem = {
  name: m.occupationalLicenses,
  description: m.occupationalLicensesNavIntro,
  intro: m.occupationalLicensesDescription,
  searchTags: [
    s.occupationalLicensesRights,
    s.occupationalLicensesJobRights,
    s.occupationalLicensesCertificate,
    s.occupationalLicensesSpecialLicense,
  ],
  path: OccupationalLicensesPaths.OccupationalLicensesRoot,
  icon: {
    icon: 'receipt',
  },
  children: [
    {
      name: m.myOccupationalLicenses,
      searchHide: true,
      path: OccupationalLicensesPaths.OccupationalLicensesRoot,
    },
    {
      name: m.detailInfo,
      navHide: true,
      path: OccupationalLicensesPaths.OccupationalLicensesDetail,
    },
    {
      name: 'type',
      navHide: true,
      path: OccupationalLicensesPaths.OccupationalLicensesHealthDirectorateDetail,
    },
    {
      name: 'type',
      navHide: true,
      path: OccupationalLicensesPaths.OccupationalLicensesEducationDetail,
    },
  ],
}
