import { getValueViaPath } from '@/islandis/application/core'
import { ExternalData, FormValue } from '@/islandis/application/types'
import { Program } from '@/islandis/clients/university-gateway-api'
import { UniversityAnswers } from '..'

export const getChosenProgram = (
  externalData: ExternalData,
  answers: UniversityAnswers,
): Program | undefined => {
  const allPrograms =
    (externalData?.programs.data as Array<Program>) || undefined

  const programId = getValueViaPath(
    answers,
    'programInformation.program',
    '',
  ) as string

  return allPrograms.find((x) => x.id === programId)
}
