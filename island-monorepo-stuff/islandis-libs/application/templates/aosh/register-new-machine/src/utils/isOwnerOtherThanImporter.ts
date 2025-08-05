import { getValueViaPath, NO, YES } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'

export const isOwnerOtherThanImporter = (answers: FormValue) => {
  const isOwnerOtherThanImporter = getValueViaPath(
    answers,
    'ownerInformation.isOwnerOtherThanImporter',
    NO,
  ) as typeof NO | typeof YES

  return isOwnerOtherThanImporter === YES
}
