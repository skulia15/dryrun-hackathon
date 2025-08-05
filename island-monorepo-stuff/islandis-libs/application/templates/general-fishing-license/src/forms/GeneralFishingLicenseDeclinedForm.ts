import { buildForm, buildCustomField } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { declined } from '../lib/messages'

export const GeneralFishingLicenseDeclinedForm: Form = buildForm({
  id: 'GeneralFishingLicenseDeclinedForm',
  title: declined.general.sectionTitle,
  mode: FormModes.REJECTED,
  children: [
    buildCustomField({
      id: 'rejected',
      component: 'Declined',
      title: declined.general.sectionTitle,
    }),
  ],
})
