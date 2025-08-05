import { FieldBaseProps } from '@/islandis/application/types'
import { Box } from '@/islandis/island-ui/core'
import { FC } from 'react'
import { InputController } from '@/islandis/shared/form-fields'

interface HiddenTextInputProps {
  field: {
    props: {
      nationalId: string
    }
  }
}

export const HiddenTextInput: FC<HiddenTextInputProps & FieldBaseProps> = ({
  field,
}) => {
  const nationalId = field?.props?.nationalId

  return (
    <Box hidden={true}>
      <InputController id={field.id} defaultValue={nationalId} />
    </Box>
  )
}
