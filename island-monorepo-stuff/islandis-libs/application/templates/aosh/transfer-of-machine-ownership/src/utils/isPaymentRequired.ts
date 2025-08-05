import { ApplicationContext } from '@/islandis/application/types'
import { getSelectedMachine } from './getSelectedMachine'

export const isPaymentRequired = ({ application }: ApplicationContext) => {
  return (
    getSelectedMachine(application.externalData, application.answers)
      ?.paymentRequiredForOwnerChange ?? true
  )
}
