import {
  buildCustomField,
  buildForm,
  buildSection,
} from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'
import { pensionSupplementFormMessage } from '../lib/messages'
import Logo from '@/islandis/application/templates/social-insurance-administration-core/assets/Logo'

export const InReview: Form = buildForm({
  id: 'PensionSupplementInReview',
  title: pensionSupplementFormMessage.shared.applicationTitle,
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
