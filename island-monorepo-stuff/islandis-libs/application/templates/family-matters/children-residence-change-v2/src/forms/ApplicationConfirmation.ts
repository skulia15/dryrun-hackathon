import {
  buildForm,
  buildSection,
  buildCustomField,
} from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'
import Logo from '@/islandis/application/templates/family-matters-core/assets/Logo'
import * as m from '../lib/messages'

export const ApplicationConfirmation: Form = buildForm({
  id: 'ApplicationConfirmation',
  title: m.application.name,
  logo: Logo,
  children: [
    buildSection({
      id: 'submitted',
      title: m.section.received,
      children: [
        buildCustomField({
          id: 'residenceChangeConfirmation',
          title: m.confirmation.general.pageTitle,
          component: 'Confirmation',
        }),
      ],
    }),
  ],
})
