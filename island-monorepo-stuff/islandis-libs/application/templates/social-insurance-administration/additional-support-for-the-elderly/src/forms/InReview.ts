import {
  buildCustomField,
  buildForm,
  buildSection,
} from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'
import Logo from '@/islandis/application/templates/social-insurance-administration-core/assets/Logo'
import { additionalSupportForTheElderyFormMessage } from '../lib/messages'

export const InReview: Form = buildForm({
  id: 'AdditionalSupportForTheElderlyInReview',
  title: additionalSupportForTheElderyFormMessage.shared.applicationTitle,
  logo: Logo,
  children: [
    buildSection({
      id: 'review',
      children: [
        buildCustomField({
          id: 'InReview',
          component: 'Review',
        }),
      ],
    }),
  ],
})
