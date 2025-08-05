import {
  FirearmCategories,
  FirearmPropertyList,
  LicenseInfo,
} from '@/islandis/clients/firearm-license'

export interface FirearmLicenseDto {
  licenseInfo: LicenseInfo | null
  properties: FirearmPropertyList | null
  categories: FirearmCategories | null
}
