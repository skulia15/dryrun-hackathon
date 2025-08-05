import { style } from '@vanilla-extract/css'

import { theme } from '@/islandis/island-ui/theme'

export const container = style({
  ':hover': {
    outlineWidth: '1px',
    outlineColor: theme.color.blue400,
    outlineStyle: 'solid',
    borderRadius: theme.border.radius.large,
  },
})
