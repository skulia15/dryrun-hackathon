import React from 'react'

import { Box, Text } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { coreMessages } from '@/islandis/application/core'

import { Label } from '../Label/Label'
import * as styles from './RadioValue.css'

interface RadioValueProps {
  label?: string
  value: 'yes' | 'no'
}

export const RadioValue = ({ label, value }: RadioValueProps) => {
  const { formatMessage } = useLocale()
  const answer = value?.toLowerCase()

  if (answer !== 'no' && answer !== 'yes') {
    console.warn(
      `This component is only used to handle radio answer 'yes' or 'no'. ${label} ${value}`,
    )
  }

  return (
    <Box className={styles.radioValue}>
      {label && <Label>{label}</Label>}

      <Text>
        {answer === undefined
          ? '—'
          : answer === 'no'
          ? formatMessage(coreMessages.radioNo)
          : formatMessage(coreMessages.radioYes)}
      </Text>
    </Box>
  )
}
