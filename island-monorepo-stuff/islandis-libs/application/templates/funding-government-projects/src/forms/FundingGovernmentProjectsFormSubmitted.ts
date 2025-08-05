import { buildForm } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { application, submitted } from '../lib/messages'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'

export const FundingGovernmentProjectsFormSubmitted: Form = buildForm({
  id: 'FundingGovernmentProjectsFormSubmitted',
  title: application.name,
  mode: FormModes.APPROVED,
  children: [
    buildFormConclusionSection({
      alertTitle: submitted.general.alertTitle,
      expandableHeader: submitted.labels.title,
      expandableIntro: submitted.labels.intro,
      expandableDescription: submitted.labels.bulletList,
    }),
  ],
})
