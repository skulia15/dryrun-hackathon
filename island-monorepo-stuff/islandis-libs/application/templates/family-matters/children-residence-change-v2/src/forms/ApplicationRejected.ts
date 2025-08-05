import {
  buildForm,
  buildSection,
  buildCustomField,
} from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'
import Logo from '@/islandis/application/templates/family-matters-core/assets/Logo'
import * as m from '../lib/messages'

export const ApplicationRejected: Form = buildForm({
  id: 'ApplicationRejected',
  title: m.application.name,
  logo: Logo,
  children: [
    buildSection({
      id: 'rejected',
      title: m.section.rejected,
      children: [
        buildCustomField({
          id: 'ApplicationRejected',
          title: m.rejected.general.pageTitle,
          component: 'Rejected',
        }),
      ],
    }),
  ],
})
