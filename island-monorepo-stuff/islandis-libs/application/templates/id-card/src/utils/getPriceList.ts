import { getValueViaPath } from '@/islandis/application/core'
import { Application } from '@/islandis/application/types'
import { ChargeItemCode } from '@/islandis/shared/constants'
import { PaymentItem } from '../lib/constants'

export const getPriceList = (application: Application) => {
  const applicationPrices = getValueViaPath(
    application.externalData,
    'payment.data',
    [],
  ) as Array<PaymentItem>

  const regularPrice = applicationPrices.find(
    (x) => x.chargeItemCode === ChargeItemCode.ID_CARD_REGULAR.toString(),
  )
  const regularDiscountPrice = applicationPrices.find(
    (x) =>
      x.chargeItemCode === ChargeItemCode.ID_CARD_OTHERS_REGULAR.toString(),
  )
  const fastPrice = applicationPrices.find(
    (x) => x.chargeItemCode === ChargeItemCode.ID_CARD_EXPRESS.toString(),
  )
  const fastDiscountPrice = applicationPrices.find(
    (x) =>
      x.chargeItemCode === ChargeItemCode.ID_CARD_OTHERS_EXPRESS.toString(),
  )

  return {
    regularPrice,
    regularDiscountPrice,
    fastPrice,
    fastDiscountPrice,
  }
}
