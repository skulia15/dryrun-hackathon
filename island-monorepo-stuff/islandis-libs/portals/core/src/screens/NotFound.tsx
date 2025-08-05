import { MessageDescriptor } from 'react-intl'

import { Box } from '@/islandis/island-ui/core'
import { Problem, m } from '@/islandis/react-spa/shared'
import { useLocale } from '@/islandis/localization'

interface NotFoundProps {
  title?: string | MessageDescriptor
}

export const NotFound = ({ title }: NotFoundProps) => {
  const { formatMessage } = useLocale()

  return (
    <Box marginY={6} marginX={[0, 6]}>
      <Problem
        tag={formatMessage(m.error)}
        type="not_found"
        expand
        title={formatMessage(title || m.notFound)}
        noBorder
      />
    </Box>
  )
}
