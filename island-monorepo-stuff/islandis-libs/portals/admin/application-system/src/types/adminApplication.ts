import * as Types from '@/islandis/api/schema'
import { ActionCardMetaData } from '@/islandis/api/schema'

export interface AdminApplication {
  id: string
  typeId: Types.ApplicationListAdminResponseDtoTypeIdEnum
  applicant: string
  state: string
  created: string
  modified: string
  name?: string
  institution?: string
  pruned?: boolean
  pruneAt?: string
  progress?: number
  actionCard?: ActionCardMetaData
  assignees: Array<string>
  applicantActors: Array<string>
  status: Types.ApplicationListAdminResponseDtoStatusEnum
  applicantName?: string
  paymentStatus?: string
}
