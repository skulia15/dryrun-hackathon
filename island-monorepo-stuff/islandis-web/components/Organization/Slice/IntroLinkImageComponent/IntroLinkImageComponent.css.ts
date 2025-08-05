import { style } from '@vanilla-extract/css'

import { themeUtils } from '@/islandis/island-ui/theme'

export const image = style({
  ...themeUtils.responsiveStyle({
    xs: {
      maxHeight: '150px',
    },
    sm: {
      maxHeight: 'unset',
    },
  }),
})
