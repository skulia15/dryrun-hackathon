import { getValueViaPath } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'

export const isApproved = (answers: FormValue) =>
  getValueViaPath<string>(answers, 'approveOrReject') === 'approve'

export const isRejected = (answers: FormValue) =>
  getValueViaPath<string>(answers, 'approveOrReject') === 'reject'
