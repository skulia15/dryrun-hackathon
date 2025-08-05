import ChildrenResidenceChangeTemplate from './lib/ChildrenResidenceChangeTemplate'

export const getDataProviders = () => import('./dataProviders/')

export const getFields = () => import('./fields/')

export * from './types'

export type { noChildren } from './lib/messages'

export default ChildrenResidenceChangeTemplate
