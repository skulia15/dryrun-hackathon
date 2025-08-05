import React, { FC, useMemo } from 'react'

import { formatText, formatTextWithLocale } from '@/islandis/application/core'
import { SubmitField, FieldBaseProps } from '@/islandis/application/types'
import { Text, Box } from '@/islandis/island-ui/core'
import { RadioController } from '@/islandis/shared/form-fields'
import { useLocale } from '@/islandis/localization'
import { Locale } from '@/islandis/shared/types'

interface Props extends FieldBaseProps {
  field: SubmitField
}

export const SubmitFormField: FC<React.PropsWithChildren<Props>> = ({
  application,
  field,
  error,
}) => {
  const {
    id,
    title = '',
    actions,
    placement,
    marginTop = 4,
    marginBottom,
  } = field
  const { formatMessage, lang: locale } = useLocale()
  const actionsAsOptions = useMemo(() => {
    return actions.map((a) => {
      return {
        label: formatText(a.name, application, formatMessage),
        dataTestId: a.dataTestId,
        value: a.event as string,
      }
    })
  }, [actions, application, formatMessage])

  if (placement === 'footer') {
    return null
  }

  return (
    <Box
      background="blue100"
      borderRadius="large"
      width="full"
      padding={4}
      marginTop={marginTop}
      marginBottom={marginBottom}
    >
      <Text variant="h4">
        {formatTextWithLocale(
          title,
          application,
          locale as Locale,
          formatMessage,
        )}
      </Text>
      <Box paddingTop={1}>
        <RadioController id={id} options={actionsAsOptions} error={error} />
      </Box>
    </Box>
  )
}
