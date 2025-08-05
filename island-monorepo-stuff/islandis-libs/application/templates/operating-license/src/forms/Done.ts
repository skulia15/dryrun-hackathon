import {
  buildCustomField,
  buildForm,
  buildMultiField,
} from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'

import { m } from '../lib/messages'

export const Done: Form = buildForm({
  id: 'OperatingLicenseApplicationComplete',
  mode: FormModes.COMPLETED,
  children: [
    buildMultiField({
      id: 'done',
      title: m.applicationComplete,
      children: [
        buildCustomField({
          id: 'overview',
          component: 'Congratulations',
          title: m.applicationCompleteTitle,
        }),
      ],
    }),
  ],
})
