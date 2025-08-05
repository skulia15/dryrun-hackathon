import { buildForm, buildDescriptionField } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'

export const PendingReview: Form = buildForm({
  id: 'ExamplePending',
  title: 'Í vinnslu',
  mode: FormModes.IN_PROGRESS,
  children: [
    buildDescriptionField({
      id: 'inReview',
      title: 'In review',
      description: 'Your application is now in review. ',
    }),
  ],
})
