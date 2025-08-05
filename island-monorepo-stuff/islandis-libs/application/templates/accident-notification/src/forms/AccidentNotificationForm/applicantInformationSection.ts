import { buildSection } from '@/islandis/application/core'
import { applicantInformation } from '../../lib/messages'
import { applicantInformationMultiField } from '@/islandis/application/ui-forms'

export const applicantInformationSection = buildSection({
  id: 'informationAboutApplicantSection',
  title: applicantInformation.general.title,
  children: [applicantInformationMultiField()],
})
