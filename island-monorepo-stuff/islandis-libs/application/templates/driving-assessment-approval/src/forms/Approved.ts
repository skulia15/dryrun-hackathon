import { buildForm, buildCustomField } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { m } from '../lib/messages'

export const Approved: Form = buildForm({
  id: 'ApprovedApplicationForm',
  mode: FormModes.APPROVED,
  children: [
    buildCustomField({
      id: 'approved',
      component: 'Congratulations',
      title: m.assessmentReceived,
    }),
  ],
})
