import React, { FC } from 'react'
import { useLocale, useNamespaces } from '@/islandis/localization'
import { m } from '@/islandis/portals/my-pages/core'
import { Text, Divider, Box } from '@/islandis/island-ui/core'
import { msg } from '../../../../../lib/messages'

interface Props {
  name: string
  showIntroTitle?: boolean
  showIntroText?: boolean
}

export const OnboardingIntro: FC<React.PropsWithChildren<Props>> = ({
  name,
  showIntroTitle,
  showIntroText = true,
}) => {
  useNamespaces('sp.settings')
  const { formatMessage } = useLocale()
  return (
    <Box>
      {showIntroTitle && (
        <>
          <Text
            variant="eyebrow"
            marginBottom={2}
            fontWeight="semiBold"
            color="purple400"
          >
            {formatMessage(m.hi)},
          </Text>
          <Text variant="h2" as="h1" marginBottom={1}>
            {name}
          </Text>
        </>
      )}
      {showIntroText && (
        <Text marginBottom={4}>{formatMessage(msg.overlayIntro)}</Text>
      )}
      <Divider />
    </Box>
  )
}
