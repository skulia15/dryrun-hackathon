import { buildForm } from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'
import { Logo } from '../assets/Logo'
import { conclusionSection } from './WorkAccidentNotificationForm/ConclusionSection'

export const Conclusion: Form = buildForm({
  id: 'ConclusionApplicationForm',
  logo: Logo,
  mode: FormModes.COMPLETED,
  children: [conclusionSection],
})
