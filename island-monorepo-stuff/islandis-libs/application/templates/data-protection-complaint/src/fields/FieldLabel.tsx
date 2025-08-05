import { useLocale } from '@/islandis/localization'
import { formatTextWithLocale } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { Text } from '@/islandis/island-ui/core'
import React, { FC } from 'react'
import { Locale } from '@/islandis/shared/types'

export const FieldLabel: FC<React.PropsWithChildren<FieldBaseProps>> = ({
  application,
  field,
}) => {
  const { title = '' } = field
  const { formatMessage, lang: locale } = useLocale()

  return (
    <Text variant="h4" marginTop={3}>
      {formatTextWithLocale(
        title,
        application,
        locale as Locale,
        formatMessage,
      )}
    </Text>
  )
}
