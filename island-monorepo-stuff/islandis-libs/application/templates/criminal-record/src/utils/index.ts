import { BasicChargeItem } from '@/islandis/application/types'
import { ChargeItemCode } from '@/islandis/shared/constants'

export const getChargeItems = (): Array<BasicChargeItem> => {
  return [{ code: ChargeItemCode.CRIMINAL_RECORD.toString() }]
}
