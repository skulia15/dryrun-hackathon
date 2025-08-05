import {
  buildCustomField,
  buildForm,
  buildSection,
} from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'
import Logo from '@/islandis/application/templates/social-insurance-administration-core/assets/Logo'
import { deathBenefitsFormMessage } from '../lib/messages'

export const InReview: Form = buildForm({
  id: 'DeathBenefitsInReview',
  title: deathBenefitsFormMessage.shared.applicationTitle,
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
