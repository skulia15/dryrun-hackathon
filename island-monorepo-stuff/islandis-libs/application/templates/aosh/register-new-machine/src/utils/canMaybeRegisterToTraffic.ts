import { getValueViaPath } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'

const maybeAllowedCategories = ['IA', 'IF', 'IM', 'JL', 'IB', 'KG']

export const canMaybeRegisterToTraffic = (answers: FormValue) => {
  const registrationNumberPrefix = getValueViaPath(
    answers,
    'machine.aboutMachine.registrationNumberPrefix',
    '',
  ) as string

  return maybeAllowedCategories.some(
    (category) => category === registrationNumberPrefix,
  )
}
