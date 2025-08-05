import { buildForm } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { information } from './sections/information'
import { constituency } from './sections/constituency'
import { overview } from './sections/overview'
import Logo from '@/islandis/application/templates/signature-collection/assets/Logo'

export const Draft: Form = buildForm({
  id: 'ParliamentaryListCreationDraft',
  mode: FormModes.DRAFT,
  renderLastScreenButton: true,
  renderLastScreenBackButton: true,
  logo: Logo,
  children: [information, constituency, overview],
})
