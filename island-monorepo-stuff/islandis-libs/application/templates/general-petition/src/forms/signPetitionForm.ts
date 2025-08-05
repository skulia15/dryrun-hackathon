import {
  buildForm,
  buildCustomField,
  buildSection,
} from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'

export const signPetitionForm: Form = buildForm({
  id: 'signPetitionForm',
  mode: FormModes.DRAFT,
  children: [
    buildSection({
      id: 'signPetitionForm',
      title: '',
      children: [
        buildCustomField({
          id: 'signPetitionForm',
          component: 'SignPetitionView',
        }),
      ],
    }),
  ],
})
