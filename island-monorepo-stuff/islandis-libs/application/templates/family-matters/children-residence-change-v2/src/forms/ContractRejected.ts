import {
  buildForm,
  buildSection,
  buildCustomField,
} from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import Logo from '@/islandis/application/templates/family-matters-core/assets/Logo'
import * as m from '../lib/messages'

const rejectedForm = (id: string): Form => {
  return buildForm({
    id: id,
    title: m.application.name,
    logo: Logo,
    mode: FormModes.REJECTED,
    children: [
      buildSection({
        id: id,
        title: m.contractRejected.general.sectionTitle,
        children: [
          buildCustomField({
            id: id,
            title: m.contractRejected.general.pageTitle,
            component: id,
          }),
        ],
      }),
    ],
  })
}

export const ParentBContractRejected = rejectedForm('ParentBContractRejected')

export const ContractRejected = rejectedForm('ContractRejected')
