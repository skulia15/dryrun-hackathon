import React from 'react'

import { Box, BoxProps } from '@/islandis/island-ui/core'
import { HTMLText } from '@/islandis/regulations'

export type HTMLBoxProps = BoxProps & {
  html: HTMLText
  dangerouslySetInnerHTML?: undefined
}

export const HTMLBox = (props: HTMLBoxProps) => {
  const { html, ...boxProps } = props
  return React.createElement(Box, {
    ...boxProps,
    dangerouslySetInnerHTML: { __html: html },
  })
}
