import { buildForm } from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'
import { Logo } from '../assets'
import { conclusion } from '../lib/messages'

export const GeneralFishingLicenseSubmittedForm: Form = buildForm({
  id: 'GeneralFishingLicenseSubmittedForm',
  logo: Logo,
  children: [
    buildFormConclusionSection({
      alertTitle: conclusion.general.title,
      expandableHeader: conclusion.information.title,
      expandableDescription: conclusion.information.bulletList,
    }),
  ],
})
