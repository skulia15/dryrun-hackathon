import { formatTextWithLocale } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { Box, Text, Tooltip } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import * as styles from './TextWithTooltip.css'
import { Locale } from '@/islandis/shared/types'

export interface Props extends FieldBaseProps {
  title?: string
  description?: string
}

export const TextWithTooltip = ({
  application,
  field,
  title = '',
  description = '',
}: Props) => {
  const { formatMessage, lang: locale } = useLocale()

  return (
    <Box paddingTop={2} className={styles.marginFix}>
      <Text as="span">
        {formatTextWithLocale(
          field.title ? field.title : title,
          application,
          locale as Locale,
          formatMessage,
        )}{' '}
        <Tooltip
          placement="top"
          text={formatTextWithLocale(
            field.description ? field.description : description,
            application,
            locale as Locale,
            formatMessage,
          )}
        />
      </Text>
    </Box>
  )
}
