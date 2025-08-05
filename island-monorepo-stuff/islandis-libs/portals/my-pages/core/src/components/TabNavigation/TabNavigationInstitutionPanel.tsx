import { GridColumn } from '@/islandis/island-ui/core'
import { useOrganization } from '@/islandis/portals/my-pages/graphql'
import InstitutionPanel from '../InstitutionPanel/InstitutionPanel'
import { MessageDescriptor } from 'react-intl'
import { OrganizationSlugType } from '@/islandis/shared/constants'
import { useLocale } from '@/islandis/localization'
import { useWindowSize } from 'react-use'
import { theme } from '@/islandis/island-ui/theme'

interface Props {
  serviceProvider: OrganizationSlugType
  tooltipText?: MessageDescriptor
}

export const TabNavigationInstitutionPanel = ({
  tooltipText,
  serviceProvider,
}: Props) => {
  const { formatMessage } = useLocale()
  const { data: organization, loading } = useOrganization(serviceProvider)
  const { width } = useWindowSize()

  const isMobile = width < theme.breakpoints.md

  return (
    <GridColumn span="1/8" offset="1/8">
      {organization?.logo && (
        <InstitutionPanel
          loading={loading}
          linkHref={organization.link ?? ''}
          linkLabel={organization.title}
          img={organization.logo?.url ?? ''}
          tooltipText={tooltipText ? formatMessage(tooltipText) : ''}
          imgContainerDisplay={isMobile ? 'block' : 'flex'}
        />
      )}
    </GridColumn>
  )
}
