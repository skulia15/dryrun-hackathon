import { useQuery } from '@apollo/client'
import { GET_ORGANIZATIONS_QUERY } from '../../lib/queries/getOrganizations'
import { Query } from '@/islandis/api/schema'
import { Organization } from '@/islandis/shared/types'

export const useOrganizations = () => {
  const { data, loading, error } = useQuery<Query>(GET_ORGANIZATIONS_QUERY)

  return {
    data: (data?.getOrganizations?.items ?? []) as Organization[],
    loading,
    error,
  }
}
