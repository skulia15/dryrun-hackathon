import {
  ExternalData,
  FormValue,
  NationalRegistryIndividual,
} from '@/islandis/application/types'
import { Routes } from '../lib/constants'
import { getValueViaPath } from '@/islandis/application/core'

export const isChild = (answers: FormValue, externalData: ExternalData) => {
  const applicantIdentity = getValueViaPath(
    externalData,
    'nationalRegistry.data',
    undefined,
  ) as NationalRegistryIndividual | undefined

  const chosenApplicantNationalId = getValueViaPath(
    answers,
    Routes.CHOSENAPPLICANTS,
    '',
  ) as string

  return applicantIdentity?.nationalId !== chosenApplicantNationalId
}
