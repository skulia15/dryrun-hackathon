import { buildForm, buildSection } from '@/islandis/application/core'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'
import { Form, FormModes } from '@/islandis/application/types'
import { m } from '../lib/messages'
import Logo from '../assets/Logo'

export const Approved: Form = buildForm({
  id: 'ApprovedApplicationForm',
  logo: Logo,
  mode: FormModes.APPROVED,
  children: [
    buildSection({
      id: 'externalData',
      title: m.externalDataSection,
      children: [],
    }),
    buildSection({
      id: 'payment',
      title: m.payment,
      children: [],
    }),
    buildFormConclusionSection({
      sectionTitle: m.confirmation,
      alertMessage: m.successTitle,
      expandableIntro: '',
      expandableDescription: m.conclusionExpandableDescription,
    }),
  ],
})
