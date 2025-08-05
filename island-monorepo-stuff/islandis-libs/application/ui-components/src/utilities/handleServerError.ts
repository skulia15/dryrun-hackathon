import { ApolloError } from '@apollo/client'
import {
  coreMessages,
  getErrorReasonIfPresent,
} from '@/islandis/application/core'

import { toast } from '@/islandis/island-ui/core'
import { FormatMessage } from '@/islandis/localization'
import { findProblemInApolloError } from '@/islandis/shared/problem'

export const handleServerError = (
  error: ApolloError,
  formatMessage: FormatMessage,
): void => {
  const problem = findProblemInApolloError(error)
  const message = problem ? problem.detail ?? problem.title : error.message

  if (problem) {
    if ('errorReason' in problem) {
      const { title, summary } = getErrorReasonIfPresent(problem.errorReason)
      const message = `${formatMessage(title)}: ${formatMessage(summary)}`
      toast.error(message)
    }
    return
  }

  toast.error(
    formatMessage(coreMessages.updateOrSubmitError, { error: message }),
  )
  console.error(error, problem)
}
