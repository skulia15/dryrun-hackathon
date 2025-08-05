import { Box } from '@/islandis/island-ui/core'
import { SLICE_SPACING } from '@/islandis/web/constants'

export const BorderAbove = () => {
  return (
    <Box
      borderTopWidth="standard"
      borderColor="standard"
      paddingBottom={SLICE_SPACING}
    />
  )
}
