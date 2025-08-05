import { Box, Stack, Text } from '@/islandis/island-ui/core'
import React, { FC } from 'react'

import { FieldBaseProps } from '@/islandis/application/types'
import { MessageDescriptor } from 'react-intl'
import { formatText } from '@/islandis/application/core'
import { useLocale } from '@/islandis/localization'

type FieldDescriptionProps = FieldBaseProps & {
  field: {
    props?: {
      subTitle?: MessageDescriptor
      description?: MessageDescriptor
    }
  }
}

const FieldDescription: FC<React.PropsWithChildren<FieldDescriptionProps>> = ({
  field,
  application,
}) => {
  const { formatMessage } = useLocale()
  const { props = {} } = field

  return (
    <Stack space={1}>
      {props.subTitle && (
        <Box marginTop={5}>
          <Text variant="h4">
            {formatText(props.subTitle, application, formatMessage)}
          </Text>
        </Box>
      )}
      {props.description && (
        <Box marginBottom={2}>
          <Text>
            {formatText(props.description, application, formatMessage)}
          </Text>
        </Box>
      )}
    </Stack>
  )
}

export default FieldDescription
