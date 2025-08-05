import { Application } from '@/islandis/application/types'
import { TagVariant } from '@/islandis/island-ui/core'
import { MessageDescriptor } from 'react-intl'

export type ApplicationCardFields = Pick<
  Application,
  'actionCard' | 'id' | 'typeId' | 'status' | 'modified' | 'name' | 'progress'
>

export interface DefaultCardData {
  tag: {
    variant: TagVariant
    label: MessageDescriptor
  }
  progress: {
    variant: 'blue' | 'red' | 'rose' | 'mint'
  }
  cta: {
    label: MessageDescriptor
  }
}

export type ApplicationCardHistoryItem = {
  date?: string
  title: string
  content?: React.ReactNode
}
