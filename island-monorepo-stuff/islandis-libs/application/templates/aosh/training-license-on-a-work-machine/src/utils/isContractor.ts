import { getValueViaPath } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'
import { TrainingLicenseOnAWorkMachineAnswers } from '../shared/types'

export const isContractor = (answers: FormValue) => {
  const certificateOfTenure = getValueViaPath<
    TrainingLicenseOnAWorkMachineAnswers['certificateOfTenure']
  >(answers, 'certificateOfTenure')
  return !certificateOfTenure?.find((x) => !x?.isContractor?.includes('yes'))
}
