import React, { FC } from 'react'

import { formatTextWithLocale } from '@/islandis/application/core'
import { TitleField, Application } from '@/islandis/application/types'
import { Box, Text } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { Locale } from '@/islandis/shared/types'

export const TitleFormField: FC<
  React.PropsWithChildren<{
    field: TitleField
    application: Application
  }>
> = ({ field, application }) => {
  const { formatMessage, lang: locale } = useLocale()
  const {
    title = '',
    titleVariant = 'h5',
    color = 'dark400',
    marginTop = 5,
    marginBottom = 1,
  } = field

  return (
    <Box marginTop={marginTop} marginBottom={marginBottom}>
      <Text variant={titleVariant} color={color}>
        {formatTextWithLocale(
          title,
          application,
          locale as Locale,
          formatMessage,
        )}
      </Text>
    </Box>
  )
}
