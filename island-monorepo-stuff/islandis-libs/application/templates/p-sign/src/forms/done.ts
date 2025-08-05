import { buildForm, buildCustomField } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'

export const done: Form = buildForm({
  id: 'done',
  title: 'Umsókn móttekin',
  mode: FormModes.COMPLETED,
  children: [
    buildCustomField({
      id: 'overview',
      component: 'Congratulations',
      title: 'Umsókn móttekin',
    }),
  ],
})
