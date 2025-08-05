import {
  buildDescriptionField,
  buildSection,
} from '@/islandis/application/core'
import { m } from '../../lib/messages'

export const notAllowedSection = buildSection({
  id: 'notAllowedSection',
  title: '',
  children: [
    buildDescriptionField({
      id: 'notAllowedDescription',
      title: m.notAllowedTitle,
      description: m.notAllowedDescription,
    }),
  ],
})
