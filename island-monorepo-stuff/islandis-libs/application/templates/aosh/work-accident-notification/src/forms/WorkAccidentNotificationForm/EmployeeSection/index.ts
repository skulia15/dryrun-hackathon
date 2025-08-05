import { buildSection } from '@/islandis/application/core'
import { sections } from '../../../lib/messages/sections'
import { employeeSubSection } from './employee'
import { FormValue } from '@/islandis/application/types'
import { WorkAccidentNotification } from '../../..'

export const employeeSection = (index: number) =>
  buildSection({
    id: `employeeSection ${index}`,
    title: () => {
      return {
        ...sections.draft.employee,
        values: {
          number: index + 1,
        },
      }
    },
    children: [employeeSubSection(index)],
    condition: (formValue: FormValue) => {
      const answers = formValue as WorkAccidentNotification
      return index < answers.employeeAmount || index === 0
    },
  })
