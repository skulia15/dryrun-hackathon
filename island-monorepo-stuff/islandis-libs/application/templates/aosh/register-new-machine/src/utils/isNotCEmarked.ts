import { getValueViaPath, NO, YES, } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'

export const isNotCEmarked = (answers: FormValue) => {
  const markedCE = getValueViaPath(
    answers,
    'machine.basicInformation.markedCE',
    YES,
  ) as typeof NO | typeof YES

  return markedCE === NO
}
