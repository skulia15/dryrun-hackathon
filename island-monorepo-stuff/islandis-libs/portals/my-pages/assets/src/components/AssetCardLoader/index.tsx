import React from 'react'
import { Box } from '@/islandis/island-ui/core'

import * as styles from './AssetCardLoader.css'
import { CardLoader } from '@/islandis/portals/my-pages/core'

export const AssetCardLoader = () => (
  <Box width="full" className={styles.root}>
    <CardLoader />
  </Box>
)
