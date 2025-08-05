import {
  buildNationalIdWithNameField,
  buildSubSection,
} from '@/islandis/application/core'

export const nationalIdWithNameSubsection = buildSubSection({
  id: 'nationalIdWithNameSubsection',
  title: 'National ID with name subsection',
  children: [
    buildNationalIdWithNameField({
      id: 'pickRole.electPerson',
      title: 'Lookup name by national ID',
    }),
  ],
})
