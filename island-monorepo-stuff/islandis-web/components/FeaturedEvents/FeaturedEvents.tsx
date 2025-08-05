import { ReactNode } from 'react'
import { BLOCKS } from '@contentful/rich-text-types'

import { Text } from '@/islandis/island-ui/core'
import { EventList } from '@/islandis/web/components'
import { FeaturedEvents as FeaturedEventsSchema } from '@/islandis/web/graphql/schema'
import { webRichText } from '@/islandis/web/utils/richText'

interface FeaturedEventsProps {
  slice: FeaturedEventsSchema
}

const FeaturedEvents = ({ slice }: FeaturedEventsProps) => {
  return (
    <EventList
      eventList={slice.resolvedEventList.items}
      namespace={slice.namespace}
      noEventsFoundFallback={
        slice.noEventsFoundText &&
        webRichText(slice.noEventsFoundText, {
          renderNode: {
            [BLOCKS.PARAGRAPH]: (_node: never, children: ReactNode) => (
              <Text variant="h4">{children}</Text>
            ),
          },
        })
      }
      parentPageSlug={
        slice.resolvedEventList.items.find(
          (eventItem) => eventItem.organization?.slug,
        )?.organization?.slug as string
      }
    />
  )
}

export default FeaturedEvents
