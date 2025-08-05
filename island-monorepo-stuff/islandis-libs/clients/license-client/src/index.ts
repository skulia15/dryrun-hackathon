export type { LicenseClientModule } from './lib/licenseClient.module'
export type { LicenseUpdateClientModule } from './lib/licenseUpdateClient.module'
export type { LicenseClientService } from './lib/licenseClient.service'
export type { LicenseUpdateClientService } from './lib/licenseUpdateClient.service'
export type { BaseLicenseUpdateClient } from './lib/clients/base/baseLicenseUpdateClient'
export type { BaseLicenseUpdateClientV2 } from './lib/clients/base/licenseUpdateClientV2'
export {
  LicenseType,
  Result,
  LicenseClient,
  LicenseVerifyExtraDataResult,
  VerifyExtraDataResult,
  PassData,
  PassDataInput,
  PassRevocationData,
} from './lib/licenseClient.type'
export type { EhicCardResponse } from './lib/clients/ehic-card-client'
export * from './lib/clients/adr-license-client'
export * from './lib/clients/firearm-license-client'
export * from './lib/clients/disability-license-client'
export * from './lib/clients/machine-license-client'
export * from './lib/clients/p-card-client'
export * from './lib/clients/ehic-card-client'
export * from './lib/clients/driving-license-client'
export * from './lib/clients/hunting-license-client'
