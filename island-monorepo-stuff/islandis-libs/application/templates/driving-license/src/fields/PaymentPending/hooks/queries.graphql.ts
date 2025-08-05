import { gql } from '@apollo/client'

export type { SUBMIT_APPLICATION } from '@/islandis/application/graphql'

export const PAYMENT_STATUS = gql`
  query status($applicationId: String!) {
    applicationPaymentStatus(applicationId: $applicationId) {
      fulfilled
    }
  }
`
