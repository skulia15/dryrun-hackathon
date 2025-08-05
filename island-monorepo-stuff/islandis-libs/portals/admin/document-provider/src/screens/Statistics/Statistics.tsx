import React from 'react'
import { useLocale } from '@/islandis/localization'
import { Box, Text } from '@/islandis/island-ui/core'
import { m } from '../../lib/messages'
import { StatisticsSearch } from '../../components/StatisticsSearch'
import { PortalModuleComponent } from '@/islandis/portals/core'

const Statistics: PortalModuleComponent = ({ userInfo }) => {
  const { formatMessage } = useLocale()

  return (
    <Box marginBottom={[2, 3, 5]}>
      <Box marginBottom={[2, 3]}>
        <Text variant="h3" as="h1">
          {formatMessage(m.StatisticsTitle)}
        </Text>
      </Box>
      <Text as="p">{formatMessage(m.StatisticsDescription)}</Text>
      <StatisticsSearch />
    </Box>
  )
}

export default Statistics
