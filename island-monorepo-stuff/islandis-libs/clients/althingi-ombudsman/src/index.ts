export * from './lib/clients-althingi-ombudsman.module'
export {
  CaseApi,
  CreateCaseRequest,
  DocumentInfo,
  LinkedContact,
} from './gen/fetch/dev'
export type { AlthingiOmbudsmanClientConfig } from './lib/clients-althingi-ombudsman.config'
export type { TokenMiddleware } from './lib/client-althingi-ombudsman.middleware'
