import { parsePhoneNumberFromString } from 'libphonenumber-js'

export {
  getChargeItems,
  getChargeItemsWithAnswers,
  getExtraData,
} from './getChargeItems'
export type { getSelectedVehicle } from './getSelectedVehicle'
export type { canReviewerApprove, canReviewerReApprove } from './canReviewerApprove'
export type { getReviewSteps } from './getReviewSteps'
export type { isLastReviewer } from './isLastReviewer'
export type { getApproveAnswers } from './getApproveAnswers'
export type { getRejecter } from './getRejecter'
export type { formatMileage } from './formatMileage'

export const formatPhoneNumber = (phoneNumber: string | undefined): string => {
  if (!phoneNumber) return ''
  const phone = parsePhoneNumberFromString(phoneNumber, 'IS')
  return phone?.formatNational() || phoneNumber
}
