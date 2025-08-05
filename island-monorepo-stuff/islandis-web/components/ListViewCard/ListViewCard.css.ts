import { style } from '@vanilla-extract/css'

import { themeUtils } from '@/islandis/island-ui/theme'

export const icon = style({
  minWidth: 30,
  width: 40,
  ...themeUtils.responsiveStyle({
    md: {
      minWidth: 40,
    },
  }),
})
