import { CopyLinkField, FieldBaseProps } from '@/islandis/application/types'
import { CopyLink as Copy } from '@/islandis/application/ui-components'
import { Text, Box } from '@/islandis/island-ui/core'
import { formatTextWithLocale } from '@/islandis/application/core'
import { useLocale } from '@/islandis/localization'
import { FieldDescription } from '@/islandis/shared/form-fields'
import { Locale } from '@/islandis/shared/types'

interface Props extends FieldBaseProps {
  field: CopyLinkField
}

export const CopyLinkFormField = ({
  field,
  showFieldName,
  application,
}: Props) => {
  const {
    id,
    link,
    marginTop,
    marginBottom,
    title,
    description,
    semiBoldLink,
    buttonTitle,
  } = field
  const { formatMessage, lang: locale } = useLocale()

  return (
    <Box
      marginTop={marginTop}
      marginBottom={marginBottom ?? 2}
      role="region"
      aria-labelledby={id + 'title'}
    >
      {showFieldName && title && (
        <Text
          variant="h4"
          as="h4"
          id={id + 'title'}
          marginBottom={description ? 0 : 2}
        >
          {formatTextWithLocale(
            title,
            application,
            locale as Locale,
            formatMessage,
          )}
        </Text>
      )}

      {description && (
        <FieldDescription
          description={formatTextWithLocale(
            description,
            application,
            locale as Locale,
            formatMessage,
          )}
        />
      )}
      <Box>
        <Copy
          linkUrl={formatTextWithLocale(
            link,
            application,
            locale as Locale,
            formatMessage,
          )}
          buttonTitle={
            buttonTitle &&
            formatTextWithLocale(
              buttonTitle,
              application,
              locale as Locale,
              formatMessage,
            )
          }
          semiBoldLink={semiBoldLink}
        />
      </Box>
    </Box>
  )
}
