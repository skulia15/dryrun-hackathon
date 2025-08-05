export * from './lib/data-protection-complaint.module'
export {
  CaseApi,
  ClientsApi,
  CreateQuickCaseRequest,
  CreateCaseRequest,
  Metadata,
  LinkedContact,
  DocumentInfo,
} from './gen/fetch'
export type { TokenMiddleware } from './lib/data-protection-complaint-client.middleware'
export type { DataProtectionComplaintClientConfig } from './lib/data-protection-complaint-client.config'
