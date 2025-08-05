import React, { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocale } from '@/islandis/localization'
import { Box, Text } from '@/islandis/island-ui/core'
import {
  getValueViaPath,
  formatTextWithLocale,
} from '@/islandis/application/core'
import { FieldBaseProps, Application } from '@/islandis/application/types'
import { ApplicationList } from '@/islandis/application/ui-components'
import { m } from '../lib/messages'
import { Locale } from '@/islandis/shared/types'

export const LinkExistingApplication: FC<
  React.PropsWithChildren<FieldBaseProps>
> = ({ application, field }) => {
  const { formatMessage, lang: locale } = useLocale()
  const { description } = field
  const navigate = useNavigate()

  const existing =
    getValueViaPath<Application[]>(
      application.externalData,
      'existingApplication.data',
    ) ?? []

  if (existing.length < 1) {
    throw new Error('no existing application - should not happen')
  }

  return (
    <>
      {description && (
        <Box marginBottom={4}>
          <Text>
            {formatTextWithLocale(
              description,
              application,
              locale as Locale,
              formatMessage,
            )}
          </Text>
        </Box>
      )}
      <Box>
        <ApplicationList
          applications={existing.map((app) => ({
            ...app,
            name: formatMessage(m.applicationForDrivingLicense),
          }))}
          onClick={(url) => navigate(`../../${url}`)}
        />
      </Box>
    </>
  )
}

export default LinkExistingApplication
