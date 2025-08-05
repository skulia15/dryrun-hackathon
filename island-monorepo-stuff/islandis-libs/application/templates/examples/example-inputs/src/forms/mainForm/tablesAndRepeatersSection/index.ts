import { buildSection } from '@/islandis/application/core'
import { tableRepeaterSubsection } from './tableRepeaterSubsection'
import { staticTableSubsection } from './staticTableSubsection'
import { fieldsRepeaterSubsection } from './fieldsrepeaterSubsection'

export const tablesAndRepeatersSection = buildSection({
  id: 'tablesAndRepeatersSection',
  title: 'Tables and repeaters',
  children: [
    staticTableSubsection,
    tableRepeaterSubsection,
    fieldsRepeaterSubsection,
  ],
})
