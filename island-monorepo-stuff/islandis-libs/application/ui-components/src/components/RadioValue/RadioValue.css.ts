import { style } from '@vanilla-extract/css'

import { spacing } from '@/islandis/island-ui/theme'

export const radioValue = style({
  marginBottom: spacing[2],

  ':last-of-type': {
    marginBottom: 0,
  },
})
