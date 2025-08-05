import { buildForm } from '@/islandis/application/core'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'
import { FormModes } from '@/islandis/application/types'

export const completedForm = buildForm({
  id: 'completedForm',
  mode: FormModes.COMPLETED,
  children: [buildFormConclusionSection({})],
})
