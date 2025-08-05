import {
  ApplicationConfigurations,
  ApplicationTypes,
} from '@/islandis/application/types'
import { useNamespaces } from '@/islandis/localization'

export const useApplicationNamespaces = (type?: ApplicationTypes) => {
  const array = [
    'application.system',
    type ? ApplicationConfigurations?.[type]?.translation ?? null : null,
  ]

  const filtered = array
    .flat(1)
    .filter((namespace): namespace is string => namespace !== null)

  useNamespaces(filtered)
}
