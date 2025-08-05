import { getValueViaPath, NO, YES, YesOrNo } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'

export const doOwnerAndImporterHaveSameNationalId = (answers: FormValue) => {
  const isOwnerOtherThanImporter = getValueViaPath(
    answers,
    'ownerInformation.isOwnerOtherThanImporter',
    NO,
  ) as YesOrNo
  const ownerNationalId = getValueViaPath(
    answers,
    'ownerInformation.owner.nationalId',
    '',
  ) as string
  const importerNationalId = getValueViaPath(
    answers,
    'importerInformation.importer.nationalId',
    '',
  ) as string

  return (
    isOwnerOtherThanImporter === YES && ownerNationalId === importerNationalId
  )
}
