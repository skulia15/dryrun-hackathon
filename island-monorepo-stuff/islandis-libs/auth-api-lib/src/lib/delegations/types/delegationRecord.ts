import { AuthDelegationType } from '@/islandis/shared/types'

export enum PersonalRepresentativeDelegationType {
  PersonalRepresentativePostholf = 'PersonalRepresentative:postholf',
}

export type DelegationRecordType =
  | AuthDelegationType
  | PersonalRepresentativeDelegationType
