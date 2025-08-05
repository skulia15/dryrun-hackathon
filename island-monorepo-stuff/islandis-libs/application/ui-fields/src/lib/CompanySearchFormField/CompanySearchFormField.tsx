import {
  CompanySearchField,
  FieldBaseProps,
} from '@/islandis/application/types'
import React, { FC } from 'react'
import {
  buildFieldRequired,
  formatText,
  formatTextWithLocale,
  getValueViaPath,
} from '@/islandis/application/core'

import { Box } from '@/islandis/island-ui/core'
import { CompanySearchController } from '@/islandis/application/ui-components'
import { useLocale } from '@/islandis/localization'
import { Locale } from '@/islandis/shared/types'

interface Props extends FieldBaseProps {
  field: CompanySearchField
}

export const CompanySearchFormField: FC<React.PropsWithChildren<Props>> = ({
  application,
  field,
  error,
}) => {
  const {
    id,
    title = '',
    placeholder,
    setLabelToDataSchema = true,
    shouldIncludeIsatNumber,
    checkIfEmployerIsOnForbiddenList,
    required,
    marginTop = [2, 4],
    marginBottom,
  } = field
  const { formatMessage, lang: locale } = useLocale()

  const searchField = getValueViaPath(application.answers, id, {
    nationalId: '',
    label: '',
  })
  const defaultAnswer = {
    value: searchField?.nationalId ?? '',
    label: searchField?.label ?? '',
  }
  const initialValue = (application.answers[id] || { ...defaultAnswer }) as {
    value: string
    label: string
  }

  return (
    <Box marginTop={marginTop} marginBottom={marginBottom}>
      <CompanySearchController
        required={buildFieldRequired(application, required)}
        checkIfEmployerIsOnForbiddenList={checkIfEmployerIsOnForbiddenList}
        shouldIncludeIsatNumber={shouldIncludeIsatNumber}
        id={id}
        error={error}
        defaultValue={initialValue}
        name={id}
        label={formatTextWithLocale(
          title,
          application,
          locale as Locale,
          formatMessage,
        )}
        placeholder={
          placeholder !== undefined
            ? formatText(placeholder as string, application, formatMessage)
            : undefined
        }
        initialInputValue={initialValue.label}
        colored
        setLabelToDataSchema={setLabelToDataSchema}
      />
    </Box>
  )
}
