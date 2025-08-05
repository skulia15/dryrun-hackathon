import { buildSection } from '@/islandis/application/core'
import { sections } from '../../../lib/messages/sections'
import { aboutSection } from './about'

export const accidentSection = buildSection({
  id: 'accidentSection',
  title: sections.draft.accident,
  children: [aboutSection],
})
