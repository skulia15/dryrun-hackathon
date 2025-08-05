import { buildForm } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'
import { application } from '../lib/messages'
import { conclusion } from '../lib/messages'

export const PaymentPlanSubmittedForm: Form = buildForm({
  id: 'PaymentPlanSubmittedForm',
  title: application.name,
  mode: FormModes.COMPLETED,
  children: [
    buildFormConclusionSection({
      alertMessage: conclusion.general.alertMessage,
      alertTitle: conclusion.general.alertTitle,
      expandableHeader: conclusion.information.title,
      expandableIntro: conclusion.information.intro,
      expandableDescription: conclusion.information.bulletList,
    }),
  ],
})
