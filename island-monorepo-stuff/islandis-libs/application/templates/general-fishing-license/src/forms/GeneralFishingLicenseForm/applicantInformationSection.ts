import { buildSection } from '@/islandis/application/core'
import { applicantInformationMultiField } from '@/islandis/application/ui-forms'
import { applicantInformation } from '../../lib/messages'

export const applicantInformationSection = buildSection({
  id: 'applicantInformationSection',
  title: applicantInformation.general.sectionTitle,
  children: [applicantInformationMultiField({ phoneRequired: true })],
})
