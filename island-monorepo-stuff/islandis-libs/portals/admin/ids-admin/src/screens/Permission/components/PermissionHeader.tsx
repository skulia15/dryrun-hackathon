import { getTranslatedValue } from '@/islandis/portals/core'
import { useLocale } from '@/islandis/localization'

import { usePermission } from '../PermissionContext'
import { EnvironmentHeader } from '../../../components/EnvironmentHeader/EnvironmentHeader'

export const PermissionHeader = () => {
  const { locale } = useLocale()
  const { selectedPermission, onEnvironmentChange, permission } =
    usePermission()

  return (
    <EnvironmentHeader
      title={getTranslatedValue(selectedPermission.displayName, locale)}
      selectedEnvironment={selectedPermission.environment}
      availableEnvironments={permission.availableEnvironments}
      onChange={onEnvironmentChange}
    />
  )
}
