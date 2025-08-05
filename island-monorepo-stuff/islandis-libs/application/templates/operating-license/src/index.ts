import OperatingLicenseTemplate from './lib/OperatingLicenseTemplate'
export type { error } from './lib/error'
export const getDataProviders = () => import('./dataProviders')
export const getFields = () => import('./fields')

export default OperatingLicenseTemplate
