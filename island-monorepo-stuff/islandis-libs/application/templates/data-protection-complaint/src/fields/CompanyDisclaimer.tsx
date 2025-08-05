import { Text } from '@/islandis/island-ui/core'
import React, { FC } from 'react'
import { useLocale } from '@/islandis/localization'
import { formatText } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { info } from '../lib/messages'

export const CompanyDisclaimer: FC<React.PropsWithChildren<FieldBaseProps>> = ({
  application,
}) => {
  const { formatMessage } = useLocale()

  return (
    <Text variant="h5" fontWeight="regular">
      <b>ATH. </b>
      {formatText(info.labels.companyDisclaimer, application, formatMessage)}
    </Text>
  )
}
