import { getValueViaPath } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'
import { ApplicationType } from '../../shared'

export const checkIsFreshman = (answers: FormValue): boolean => {
  return (
    getValueViaPath<ApplicationType>(answers, 'applicationType.value') ===
    ApplicationType.FRESHMAN
  )
}
