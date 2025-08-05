import {
  buildSection,
  buildCustomField,
  buildMultiField,
  buildSubmitField,
} from '@/islandis/application/core'
import { application, review } from '../../lib/messages'
import { DefaultEvents } from '@/islandis/application/types'

export const ReviewSection = buildSection({
  id: 'review',
  title: review.general.sectionTitle,
  children: [
    buildMultiField({
      id: 'reviewMultiField',
      title: review.general.pageTitle,
      description: review.general.description,
      space: 1,
      children: [
        buildCustomField({
          id: 'review',
          component: 'Review',
        }),
        buildSubmitField({
          id: 'submit',
          placement: 'footer',
          refetchApplicationAfterSubmit: true,
          actions: [
            {
              event: DefaultEvents.SUBMIT,
              name: application.submit,
              type: 'primary',
            },
          ],
        }),
      ],
    }),
  ],
})
