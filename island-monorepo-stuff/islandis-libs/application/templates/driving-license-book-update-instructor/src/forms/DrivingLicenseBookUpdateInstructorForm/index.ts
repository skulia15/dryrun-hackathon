import { buildForm, buildSection } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { confirmation } from '../../lib/messages'
import { informationSection } from './informationSection'
import { prerequisitesSection } from './prerequisitesSection'

export const DrivingLicenseBookUpdateInstructorForm: Form = buildForm({
  id: 'DrivingLicenseBookUpdateInstructorFormDraft',
  mode: FormModes.DRAFT,
  renderLastScreenButton: true,
  renderLastScreenBackButton: true,
  children: [
    prerequisitesSection,
    informationSection,
    buildSection({
      id: 'confirmation',
      title: confirmation.general.sectionTitle,
      children: [],
    }),
  ],
})
