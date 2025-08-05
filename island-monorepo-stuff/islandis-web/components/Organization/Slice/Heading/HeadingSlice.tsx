import React from 'react'

import { Box } from '@/islandis/island-ui/core'
import { Heading } from '@/islandis/web/components'
import { HeadingSlice as HeadlingSliceSchema } from '@/islandis/web/graphql/schema'

interface SliceProps {
  slice: HeadlingSliceSchema
}

export const HeadingSlice: React.FC<React.PropsWithChildren<SliceProps>> = ({
  slice,
}) => {
  return (
    <section key={slice.id} id={slice.id}>
      <Box>
        <Heading {...slice} />
      </Box>
    </section>
  )
}
