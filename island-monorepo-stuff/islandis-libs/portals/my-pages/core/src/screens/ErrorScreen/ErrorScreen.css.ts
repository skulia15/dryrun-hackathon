import { themeUtils } from '@/islandis/island-ui/theme'
import { style } from '@vanilla-extract/css'

export const img = style({
  maxHeight: '135px',
  ...themeUtils.responsiveStyle({
    md: {
      maxHeight: '300px',
      minHeight: '250px',
    },
  }),
})

export const errorScreenTextContainer = style({
  maxWidth: 660,
})
