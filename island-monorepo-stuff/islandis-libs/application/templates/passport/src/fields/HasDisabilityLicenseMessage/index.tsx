import { FC, useEffect } from 'react'
import { AlertMessage, Box } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { m } from '../../lib/messages'
import { FieldBaseProps } from '@/islandis/application/types'
import { useFormContext } from 'react-hook-form'
import { gql, useQuery } from '@apollo/client'
import { LoadingDots } from '@/islandis/island-ui/core'
import { Markdown } from '@/islandis/shared/components'

const hasDisabilityLicense = `
  query hasDisabilityLicense {
    hasDisabilityLicense
  }
`

export const HasDisabilityLicenseMessage: FC<
  React.PropsWithChildren<FieldBaseProps>
> = () => {
  const { data, loading, error, refetch } = useQuery(
    gql(hasDisabilityLicense),
    {
      notifyOnNetworkStatusChange: true,
    },
  )

  const { setValue } = useFormContext()

  useEffect(() => {
    if (data && !!data.hasDisabilityLicense) {
      setValue('personalInfo.hasDisabilityLicense', data.hasDisabilityLicense)
    }
  }, [data])

  useEffect(() => {
    refetch()
  }, [])

  const { formatMessage } = useLocale()

  return (
    <Box style={{ fontSize: 14 }}>
      {!loading ? (
        <AlertMessage
          message={
            <Markdown>
              {error
                ? formatMessage(m.disabilityRecordError)
                : data?.hasDisabilityLicense
                ? formatMessage(m.disabilityRecordInfoMessage)
                : formatMessage(m.noDisabilityRecordInfoMessage)}
            </Markdown>
          }
          type={
            error ? 'error' : data?.hasDisabilityLicense ? 'success' : 'info'
          }
        />
      ) : (
        <Box display="flex" justifyContent="center" marginTop={2}>
          <LoadingDots />
        </Box>
      )}
    </Box>
  )
}
