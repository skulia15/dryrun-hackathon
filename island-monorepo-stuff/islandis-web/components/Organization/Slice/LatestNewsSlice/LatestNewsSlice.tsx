import React from 'react'

import { Box } from '@/islandis/island-ui/core'
import { NewsItems } from '@/islandis/web/components'
import { LatestNewsSlice as LatestNewsSliceSchema } from '@/islandis/web/graphql/schema'
import { LinkType } from '@/islandis/web/hooks'

interface SliceProps {
  slice: LatestNewsSliceSchema
  slug: string
  linkType?: LinkType
  overview?: LinkType
  latestNewsSliceColorVariant?: 'default' | 'blue'
  forceTitleSectionHorizontalPadding?: boolean
}

export const LatestNewsSlice: React.FC<React.PropsWithChildren<SliceProps>> = ({
  slice,
  slug,
  linkType = 'organizationnews',
  overview = 'organizationnewsoverview',
  latestNewsSliceColorVariant = 'default',
  forceTitleSectionHorizontalPadding = false,
}) => {
  return (
    <Box
      component="section"
      paddingTop={[5, 5, 8]}
      paddingBottom={[2, 2, 5]}
      aria-labelledby="news-items-title"
    >
      <NewsItems
        heading={slice.title}
        headingTitle="news-items-title"
        seeMoreText={slice.readMoreText}
        items={slice.news}
        linkType={linkType}
        overview={overview}
        parameters={[slug]}
        seeMoreHref={slice.readMoreLink?.url}
        forceTitleSectionHorizontalPadding={forceTitleSectionHorizontalPadding}
        colorVariant={latestNewsSliceColorVariant}
      />
    </Box>
  )
}
