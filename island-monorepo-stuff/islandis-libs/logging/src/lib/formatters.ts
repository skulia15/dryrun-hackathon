import { MESSAGE } from 'triple-beam'
import { format } from 'winston'

import { maskNationalId } from '@/islandis/shared/pii'

const messageSymbol = MESSAGE as unknown as string

export const maskNationalIdFormatter = format((info) => {
  info[messageSymbol] = maskNationalId(info[messageSymbol])
  return info
})
