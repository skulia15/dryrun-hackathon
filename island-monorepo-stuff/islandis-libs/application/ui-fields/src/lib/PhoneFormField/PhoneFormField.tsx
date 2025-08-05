import React, { FC } from 'react'
import { useFormContext } from 'react-hook-form'
import {
  buildFieldRequired,
  formatText,
  formatTextWithLocale,
} from '@/islandis/application/core'
import { FieldBaseProps, PhoneField } from '@/islandis/application/types'
import { Box } from '@/islandis/island-ui/core'
import {
  PhoneInputController,
  FieldDescription,
} from '@/islandis/shared/form-fields'
import { useLocale } from '@/islandis/localization'
import { getDefaultValue } from '../../getDefaultValue'
import { Locale } from '@/islandis/shared/types'

interface Props extends FieldBaseProps {
  field: PhoneField
}

export const PhoneFormField: FC<React.PropsWithChildren<Props>> = ({
  autoFocus,
  application,
  error,
  field,
  showFieldName,
}) => {
  const {
    id,
    disabled,
    title = '',
    description,
    placeholder,
    backgroundColor,
    required,
    readOnly,
    dataTestId,
    allowedCountryCodes,
    enableCountrySelector = false,
    marginTop,
    marginBottom,
    onChange = () => undefined,
    clearOnChange,
  } = field
  const { control, clearErrors } = useFormContext()
  const { formatMessage, lang: locale } = useLocale()

  return (
    <Box marginTop={marginTop} marginBottom={marginBottom}>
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

      <Box paddingTop={2}>
        <PhoneInputController
          disabled={disabled}
          readOnly={readOnly}
          id={id}
          dataTestId={dataTestId}
          allowedCountryCodes={allowedCountryCodes}
          placeholder={formatText(
            placeholder || '',
            application,
            formatMessage,
          )}
          label={
            showFieldName
              ? formatTextWithLocale(
                  title,
                  application,
                  locale as Locale,
                  formatMessage,
                )
              : undefined
          }
          locale={locale as Locale}
          autoFocus={autoFocus}
          error={error}
          control={control}
          disableDropdown={!enableCountrySelector}
          onChange={(e) => {
            if (error) {
              clearErrors(id)
            }
            onChange(e)
          }}
          defaultValue={getDefaultValue(field, application)}
          backgroundColor={backgroundColor}
          required={buildFieldRequired(application, required)}
          clearOnChange={clearOnChange}
        />
      </Box>
    </Box>
  )
}
