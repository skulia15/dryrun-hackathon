import React from 'react'
import { useIntl } from 'react-intl'

import { Text } from '@/islandis/island-ui/core'
import { getNextPeriod } from '@/islandis/financial-aid/shared/lib'
import { useLocale } from '@/islandis/localization'

import { spouseApproved } from '../../../lib/messages'

const SpouseApproved = () => {
  const { formatMessage } = useIntl()
  const { lang } = useLocale()

  return (
    <Text variant="h3" fontWeight="light" marginBottom={[4, 4, 5]}>
      {formatMessage(spouseApproved.message, {
        month: getNextPeriod(lang).month,
      })}
    </Text>
  )
}

export default SpouseApproved
