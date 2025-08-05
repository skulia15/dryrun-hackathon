import {
  buildCustomField,
  buildForm,
  buildSection,
} from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'

export const InReview: Form = buildForm({
  id: 'inReviewForm',
  children: [
    buildSection({
      id: 'review',
      children: [
        buildCustomField({
          id: 'inReview',
          component: 'Review',
        }),
      ],
    }),
  ],
})
