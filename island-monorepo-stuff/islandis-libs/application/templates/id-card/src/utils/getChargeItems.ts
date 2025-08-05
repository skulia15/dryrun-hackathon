import { getValueViaPath } from '@/islandis/application/core'
import { Application, BasicChargeItem } from '@/islandis/application/types'
import { ChargeItemCode } from '@/islandis/shared/constants'
import { Routes } from '../lib/constants'
import { checkForDiscount } from './hasDiscount'
import { Services } from '../shared/types'

export const getChargeItems = (
  application: Application,
): Array<BasicChargeItem> => {
  const chosenPaymentForm = getValueViaPath(
    application.answers,
    `${Routes.PRICELIST}.priceChoice`,
  )
  const hasDiscount = checkForDiscount(application)
  if (chosenPaymentForm === Services.REGULAR && !hasDiscount) {
    return [{ code: ChargeItemCode.ID_CARD_REGULAR.toString() }]
  } else if (chosenPaymentForm === Services.REGULAR && hasDiscount) {
    return [{ code: ChargeItemCode.ID_CARD_OTHERS_REGULAR.toString() }]
  } else if (chosenPaymentForm === Services.EXPRESS && !hasDiscount) {
    return [{ code: ChargeItemCode.ID_CARD_EXPRESS.toString() }]
  } else if (chosenPaymentForm === Services.EXPRESS && hasDiscount) {
    return [{ code: ChargeItemCode.ID_CARD_OTHERS_EXPRESS.toString() }]
  }
  return []
}
