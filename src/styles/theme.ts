import { spacing as spacingPrimitives } from './tokens/tokens'
import * as colorTokens from './colors/colors'

export const UNIT = 8

if (!spacingPrimitives) {
  throw new Error('spacingPrimitives is missing!')
}

export const spacing = {
  0: spacingPrimitives['0'].$value ?? UNIT * 0,
  1: spacingPrimitives['8'].$value ?? UNIT * 1,
  2: spacingPrimitives['16'].$value ?? UNIT * 2,
  3: spacingPrimitives['24'].$value ?? UNIT * 3,
  4: spacingPrimitives['32'].$value ?? UNIT * 4,
  5: spacingPrimitives['40'].$value ?? UNIT * 5,
  6: spacingPrimitives['48'].$value ?? UNIT * 6,
  7: spacingPrimitives['56'].$value ?? UNIT * 7,
  8: spacingPrimitives['64'].$value ?? UNIT * 8,
  9: spacingPrimitives['72'].$value ?? UNIT * 9,
  10: spacingPrimitives['80'].$value ?? UNIT * 10,
  12: spacingPrimitives['96'].$value ?? UNIT * 12,
  13: spacingPrimitives['104'].$value ?? UNIT * 13,
  14: UNIT * 14,
  15: spacingPrimitives['120'].$value ?? UNIT * 15,
  20: UNIT * 20,
  21: UNIT * 21,
  22: UNIT * 22,
  23: UNIT * 23,
  24: UNIT * 24,
  28: UNIT * 28,
  30: UNIT * 30,
  200: spacingPrimitives['200'].$value ?? UNIT * 25,
  none: UNIT * 0,
  smallGutter: spacingPrimitives['4'].$value ?? UNIT * 0.5,
  gutter: spacingPrimitives['16'].$value ?? UNIT * 2,
  containerGutter: spacingPrimitives['48'].$value ?? UNIT * 6,
  auto: 'auto',
  p1: 8,
  p2: 12,
  p3: 14,
  p4: 16,
  p5: 18,
}

export const theme = {
  breakpoints: {
    xs: 0,
    sm: 576,
    md: 767,
    lg: 992,
    xl: 1440,
  },
  contentWidth: {
    small: 774,
    medium: 940,
    large: 1440,
  },
  headerHeight: {
    small: 80,
    large: 112,
  },
  zIndex: {
    below: -1,
    base: 0,
    above: 1,
    belowHeader: 9,
    header: 10,
    aboveHeader: 11,
    belowModal: 19,
    modal: 20,
    aboveModal: 21,
  },
  touchableSize: 10,
  typography: {
    fontFamily: 'var(--font-family)',
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    headingsFontWeight: 600,
    baseFontSize: 18,
    baseLineHeight: 1.5,
  },
  spacing,
  transforms: {
    touchable: 'scale(0.98)',
  },
  transitions: {
    fast: 'transform .125s ease, opacity .125s ease',
    touchable: 'transform 0.2s cubic-bezier(0.02, 1.505, 0.745, 1.235)',
  },
  border: {
    style: {
      solid: 'solid',
    },
    radius: {
      standard: '4px',
      large: '8px',
      md: '12px',
      lg: '16px',
      full: '9999px',
    },
    width: {
      standard: 1,
      large: 2,
      xl: 3,
    },
    color: {
      ...colorTokens,
    },
  },
  shadows: {
    small: '0 2px 4px 0px rgba(28,28,28,.1)',
    medium: '0 8px 8px 0px rgba(28,28,28,.1)',
    large: '0 20px 20px 0px rgba(28,28,28,.2)',
    strong: '0px 4px 30px rgba(0, 97, 255, 0.16)',
    subtle: '0px 4px 30px #F2F7FF',
  },
  color: {
    ...colorTokens,
  },
  grid: {
    gutter: {
      desktop: 24,
      mobile: 12,
    },
  },
}
