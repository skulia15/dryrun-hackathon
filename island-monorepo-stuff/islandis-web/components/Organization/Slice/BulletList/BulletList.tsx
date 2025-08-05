import React from 'react'

import { BulletEntry, BulletList } from '@/islandis/web/components'
import { BorderAbove } from '@/islandis/web/components'
import { BulletListSlice as BulletListProps } from '@/islandis/web/graphql/schema'

interface SliceProps {
  slice: BulletListProps
}

export const BulletListSlice: React.FC<React.PropsWithChildren<SliceProps>> = ({
  slice,
}) => {
  return (
    <section
      key={slice.id}
      id={slice.id}
      aria-labelledby={'sliceTitle-' + slice.id}
    >
      {slice.dividerOnTop && <BorderAbove />}
      <BulletList
        bullets={
          slice.bullets
            .map((bullet) => {
              switch (bullet.__typename) {
                case 'IconBullet':
                  return {
                    ...bullet,
                    type: 'IconBullet',
                    icon: bullet.icon.url,
                  }
                case 'NumberBulletGroup':
                  return { ...bullet, type: 'NumberBulletGroup' }
                default:
                  return null
              }
            })
            .filter(Boolean) as BulletEntry[]
        }
      />
    </section>
  )
}
