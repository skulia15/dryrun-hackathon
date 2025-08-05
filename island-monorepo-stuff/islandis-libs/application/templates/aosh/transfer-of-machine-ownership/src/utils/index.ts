import { ChargeItemCode } from '@/islandis/shared/constants'
import { parsePhoneNumberFromString } from 'libphonenumber-js'
import {
  Application,
  BasicChargeItem,
  FormValue,
} from '@/islandis/application/types'
import { TransferOfMachineOwnershipAnswers } from '..'

export const formatIsk = (value: number): string =>
  value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' kr.'

export const formatPhoneNumber = (phoneNumber: string): string => {
  const phone = parsePhoneNumberFromString(phoneNumber, 'IS')
  return phone?.formatNational() || phoneNumber
}
export type { getSelectedMachine } from './getSelectedMachine'
export type { getReviewSteps } from './getReviewSteps'
export type { hasReviewerApproved } from './hasReviewerApproved'
export type { getApproveAnswers } from './getApproveAnswers'
export type { getRejecter } from './getRejecter'
export type { doSellerAndBuyerHaveSameNationalId } from './doSellerAndBuyerHaveSameNationalId'

export const getChargeItems = (
  application: Application<FormValue>,
): Array<BasicChargeItem> => {
  const answers = application.answers as TransferOfMachineOwnershipAnswers
  if (answers.machine?.paymentRequiredForOwnerChange === false) {
    return []
  }

  return [
    { code: ChargeItemCode.AOSH_TRANSFER_OF_MACHINE_OWNERSHIP.toString() },
  ]
}
