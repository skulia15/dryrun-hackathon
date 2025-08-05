import React, { useEffect } from 'react'
import { Box, Text } from '@/islandis/island-ui/core'
import { InputController } from '@/islandis/shared/form-fields'
import { useFormContext } from 'react-hook-form'

type PropTypes = { name: string; total: number; label: string; title?: string }

export const Total = ({ name, total, label, title }: PropTypes) => {
  const { setValue } = useFormContext()

  useEffect(() => {
    setValue(name, total.toString())
  }, [total])

  return (
    <Box paddingY={3}>
      {title ? (
        <Text as="h4" variant="h4" paddingBottom={1}>
          {title}
        </Text>
      ) : null}

      <InputController
        id={name}
        name={name}
        label={label}
        rightAlign
        readOnly
        backgroundColor="blue"
        currency
      />
    </Box>
  )
}
