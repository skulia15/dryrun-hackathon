import { getValueViaPath, NO, YES } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'

export const hasOperator = (answers: FormValue) => {
  const hasOperator = getValueViaPath(
    answers,
    'operatorInformation.hasOperator',
    NO,
  ) as typeof NO | typeof YES

  return hasOperator === YES
}
