export * from './lib/drivingLicenseApi.service'
export * from './lib/drivingLicenseApi.module'
export * from './lib/drivingLicenseApi.types'

export type { DrivingLicenseApi } from './lib/drivingLicenseApi.service'
export type { DrivingLicenseApiConfig } from './lib/drivingLicenseApi.config'
export {
  DriverLicenseDto,
  CategoryDto,
  PostTemporaryLicenseWithHealthDeclaration,
  HealthDeclarationModel,
} from './v5/index'
