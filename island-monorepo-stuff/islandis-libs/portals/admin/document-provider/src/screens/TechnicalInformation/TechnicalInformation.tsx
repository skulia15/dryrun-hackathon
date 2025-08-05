import React from 'react'
import { useLocale } from '@/islandis/localization'
import { Box, Text } from '@/islandis/island-ui/core'
import { m } from '../../lib/messages'
import { PortalModuleComponent } from '@/islandis/portals/core'

const TechnicalInformation: PortalModuleComponent = ({ userInfo }) => {
  const { formatMessage } = useLocale()

  return (
    <Box marginBottom={[2, 3, 5]}>
      <Text variant="h3" as="h1">
        {formatMessage(m.TechnicalInformationTitle)}
      </Text>
      <Text as="p">{formatMessage(m.TechnicalInformationDescription)}</Text>
    </Box>
  )
}

export default TechnicalInformation
