import React, { FC, useMemo } from 'react'

import { formatTextWithLocale } from '@/islandis/application/core'
import { Application, DescriptionField } from '@/islandis/application/types'
import { Box, Text, Tooltip } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { Markdown } from '@/islandis/shared/components'
import { Locale } from '@/islandis/shared/types'
import { useFormContext } from 'react-hook-form'

export const DescriptionFormField: FC<
  React.PropsWithChildren<{
    application: Application
    field: DescriptionField
    showFieldName: boolean
  }>
> = ({ application, field, showFieldName }) => {
  const { space: paddingTop = 2, marginBottom, marginTop } = field
  const { formatMessage, lang: locale } = useLocale()
  const { getValues } = useFormContext()
  const values = getValues()

  const updatedApplication = useMemo(
    () => ({ ...application, answers: values }),
    [application, values],
  )

  return (
    <Box
      paddingTop={paddingTop}
      marginBottom={marginBottom}
      marginTop={marginTop}
    >
      {showFieldName && (
        <Text variant={field.titleVariant}>
          {formatTextWithLocale(
            field.title ?? '',
            updatedApplication,
            locale as Locale,
            formatMessage,
          )}
          {field.titleTooltip && (
            <Box marginLeft={1} display="inlineBlock">
              <Tooltip
                placement="top"
                text={formatTextWithLocale(
                  field.titleTooltip,
                  updatedApplication,
                  locale as Locale,
                  formatMessage,
                )}
              />
            </Box>
          )}
        </Text>
      )}
      {(field.description || field.tooltip) && (
        <Text>
          {field.description && (
            <Markdown>
              {formatTextWithLocale(
                field.description,
                updatedApplication,
                locale as Locale,
                formatMessage,
              )}
            </Markdown>
          )}
          {field.tooltip && (
            <Tooltip
              placement="top"
              text={formatTextWithLocale(
                field.tooltip,
                updatedApplication,
                locale as Locale,
                formatMessage,
              )}
            />
          )}
        </Text>
      )}
    </Box>
  )
}
