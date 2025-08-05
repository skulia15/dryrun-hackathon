import { buildForm } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'
import { institutionApplicationMessages as m } from '../lib/messages'

export const approved: Form = buildForm({
  id: 'InstitutionCollaborationApprovedForm',
  mode: FormModes.APPROVED,
  children: [
    buildFormConclusionSection({
      alertTitle: m.confirmation.sectionTitle,
      expandableHeader: m.confirmation.sectionInfoHeader,
      expandableDescription: m.confirmation.sectionInfoBulletPoints,
    }),
  ],
})
