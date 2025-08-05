import { buildForm } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { Logo } from '../../components/Logo'
import { prerequisitesSection } from './prerequisitesSection'

export const PrerequisitesForm: Form = buildForm({
  id: 'PrerequisitesForm',
  mode: FormModes.NOT_STARTED,
  renderLastScreenButton: true,
  logo: Logo,
  children: [prerequisitesSection],
})
