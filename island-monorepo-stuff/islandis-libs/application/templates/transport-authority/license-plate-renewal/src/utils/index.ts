import { LicensePlateRenewal } from '../lib/dataSchema'
import { ChargeItemCode } from '@/islandis/shared/constants'
import {
  Application,
  BasicChargeItem,
  ExtraData,
} from '@/islandis/application/types'
import { isPaymentRequired } from './isPaymentRequired'

export const getChargeItems = (
  application: Application,
): Array<BasicChargeItem> => {
  const paymentRequired = isPaymentRequired({ application })
  return paymentRequired
    ? [
        {
          code: ChargeItemCode.TRANSPORT_AUTHORITY_LICENSE_PLATE_RENEWAL.toString(),
        },
      ]
    : []
}

export const getExtraData = (application: Application): ExtraData[] => {
  const answers = application.answers as LicensePlateRenewal
  return [{ name: 'vehicle', value: answers?.pickPlate?.regno }]
}

export type { getSelectedVehicle } from './getSelectedVehicle'
export type { checkCanRenew } from './checkCanRenew'
