import { getValueViaPath } from '@/islandis/application/core'
import { Application, BasicChargeItem } from '@/islandis/application/types'
import { Participant } from '../shared/types'

export const getChargeItems = (
  application: Application,
): Array<BasicChargeItem> => {
  const codeFromVer = getValueViaPath<string>(
    application.externalData,
    'seminar.data.feeCodeDirectPayment',
  )
  const participantList =
    getValueViaPath<Participant[]>(application.answers, 'participantList') ?? []
  return [{ code: codeFromVer || '', quantity: participantList.length }]
}
