import {
  Application,
  BasicChargeItem,
  ExtraData,
} from '@/islandis/application/types'
import { ChargeItemCode } from '@/islandis/shared/constants'
import { OrderVehicleRegistrationCertificateAnswers } from '..'

export type { getSelectedVehicle } from './getSelectedVehicle'

export const getChargeItems = (): Array<BasicChargeItem> => {
  return [
    {
      code: ChargeItemCode.TRANSPORT_AUTHORITY_ORDER_VEHICLE_REGISTRATION_CERTIFICATE.toString(),
    },
  ]
}

export const getExtraData = (application: Application): ExtraData[] => {
  const answers =
    application.answers as OrderVehicleRegistrationCertificateAnswers
  return [{ name: 'vehicle', value: answers?.pickVehicle?.plate }]
}
