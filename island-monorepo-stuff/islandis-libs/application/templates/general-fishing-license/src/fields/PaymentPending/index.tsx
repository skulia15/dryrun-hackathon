import { DefaultEvents, FieldBaseProps } from '@/islandis/application/types'
import React, { FC } from 'react'
import { PaymentPending } from '@/islandis/application/ui-components'

export const PaymentPendingScreen: FC<
  React.PropsWithChildren<FieldBaseProps>
> = ({ application, refetch }) => (
  <PaymentPending
    application={application}
    refetch={refetch}
    targetEvent={DefaultEvents.SUBMIT}
  />
)
