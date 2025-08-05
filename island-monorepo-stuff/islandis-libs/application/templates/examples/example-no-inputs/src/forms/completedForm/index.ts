import { buildForm } from '@/islandis/application/core'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'
import { FormModes } from '@/islandis/application/types'

export const completedForm = buildForm({
  id: 'completedForm',
  mode: FormModes.COMPLETED,
  children: [
    buildFormConclusionSection({
      alertTitle: 'Congratulations',
      alertMessage:
        'You have now looked at all the fields with no inputs that the application system offers',
    }),
  ],
})
