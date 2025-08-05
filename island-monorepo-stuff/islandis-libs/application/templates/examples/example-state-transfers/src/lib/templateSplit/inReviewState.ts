import { ApiActions, Events, Roles, States } from '../../utils/types'
import {
  ApplicationContext,
  DefaultEvents,
  defineTemplateApi,
} from '@/islandis/application/types'
import { ApplicationStateSchema } from '@/islandis/application/types'
import { FormModes } from '@/islandis/application/types'
import { DefaultStateLifeCycle } from '@/islandis/application/core'
import { StateNodeConfig } from 'xstate'

export const inReviewState: StateNodeConfig<
  ApplicationContext,
  ApplicationStateSchema<Events>,
  Events
> = {
  meta: {
    name: 'In Review',
    status: FormModes.IN_PROGRESS,
    lifecycle: DefaultStateLifeCycle,
    onEntry: [
      defineTemplateApi({
        action: ApiActions.moveToReviewState,
        order: 1,
      }),
    ],
    roles: [
      {
        id: Roles.APPLICANT,
        formLoader: () =>
          import('../../forms/applicantInReviewForm').then((module) =>
            Promise.resolve(module.ApplicantInReviewForm),
          ),
        read: 'all',
      },
      {
        id: Roles.ASSIGNEE,
        formLoader: () =>
          import('../../forms/assigneeInReviewForm').then((module) =>
            Promise.resolve(module.AssigneeInReviewForm),
          ),
        read: 'all',
        write: 'all',
      },
    ],
  },
  on: {
    [DefaultEvents.EDIT]: {
      target: States.DRAFT,
      actions: 'unAssignUser',
    },
    [DefaultEvents.APPROVE]: {
      target: States.APPROVED,
    },
    [DefaultEvents.REJECT]: {
      target: States.REJECTED,
    },
  },
}
