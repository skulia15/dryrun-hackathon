import { ActionCard, Box, Text } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import React, { FC } from 'react'
import { m } from '../../lib/messages'

interface FileValueLineProps {
  label?: string
}

export const FileValueLine: FC<React.PropsWithChildren<FileValueLineProps>> = ({
  label = '',
}) => {
  const { formatMessage } = useLocale()

  return (
    <Box paddingY={2}>
      <Text variant="h3">{formatMessage(m.files)}</Text>
      <Box paddingY={2}>
        <ActionCard
          heading={label}
          headingVariant="h4"
          cta={{
            label: '',
          }}
          tag={{
            label: 'PDF',
          }}
          backgroundColor="blue"
        />
      </Box>
    </Box>
  )
}
