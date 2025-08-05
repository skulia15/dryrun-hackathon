import { getValueViaPath } from '@/islandis/application/core'
import { ApplicationContext } from '@/islandis/application/types'
import { info } from 'kennitala'

export const isPaymentRequired = ({ application }: ApplicationContext) => {
  const nationalId = getValueViaPath(
    application.externalData,
    'identity.data.nationalId',
    '',
  ) as string
  if (!nationalId) {
    return true
  }

  const age = info(nationalId).age
  return age < 65
}
