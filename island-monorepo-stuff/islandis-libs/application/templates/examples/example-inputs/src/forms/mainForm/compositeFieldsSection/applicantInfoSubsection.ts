import { buildSubSection } from '@/islandis/application/core'
import { applicantInformationMultiField } from '@/islandis/application/ui-forms'

export const applicantInfoSubsection = buildSubSection({
  id: 'applicantInfoSubsection',
  title: 'Applicant Info Subsection',
  // Common form, fills automatically with applicant information
  children: [applicantInformationMultiField()],
})
