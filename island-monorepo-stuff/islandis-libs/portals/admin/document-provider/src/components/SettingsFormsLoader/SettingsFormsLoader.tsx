import { SkeletonLoader, Stack } from '@/islandis/island-ui/core'
import React from 'react'

export function SettingsFormsLoader({
  numberOfLoaders,
}: {
  numberOfLoaders: number
}) {
  return (
    <Stack space={2}>
      {[...Array(numberOfLoaders)].map((_, i) => (
        <SkeletonLoader borderRadius="large" height={62} key={'' + i} />
      ))}
    </Stack>
  )
}
