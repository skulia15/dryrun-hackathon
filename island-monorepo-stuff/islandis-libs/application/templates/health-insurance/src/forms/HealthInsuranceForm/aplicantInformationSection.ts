import { buildSection } from '@/islandis/application/core'
import { m } from '../../lib/messages/messages'
import { applicantInformationMultiField } from '@/islandis/application/ui-forms'

export const applicantInformationSection = buildSection({
  id: 'applicantInfoSection',
  title: m.applicantInfoSection,
  children: [applicantInformationMultiField()],
})
