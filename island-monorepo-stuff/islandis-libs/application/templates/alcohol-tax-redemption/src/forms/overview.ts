import { buildForm } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { overview } from '../lib/messages'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'

export const overviewForm: Form = buildForm({
  id: 'OverviewForm',
  title: overview.sectionTitle,
  mode: FormModes.COMPLETED,
  children: [
    buildFormConclusionSection({
      alertMessage: overview.alertMessage,
      alertTitle: overview.alertTitle,
      expandableDescription: overview.expandableDescription,
      expandableHeader: overview.expandeableHeader,
      expandableIntro: overview.expandableIntro,
    }),
  ],
})
