import { gql } from '@apollo/client'
import { MachineParentCategoryDetailsDto } from '@/islandis/clients/work-machines'
import { MACHINE_CATEGORY } from '../graphql/queries'
import { useLazyQuery } from './useLazyQuery'

export const useLazyMachineCategory = () => {
  return useLazyQuery<
    {
      getMachineParentCategoryByTypeAndModel: MachineParentCategoryDetailsDto[]
    },
    {
      input: {
        type: string
        model: string
      }
    }
  >(
    gql`
      ${MACHINE_CATEGORY}
    `,
  )
}
