import { getValueViaPath } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'

export const isRejected = (answers: FormValue) => {
  return getValueViaPath<boolean>(answers, 'rejected') ?? false
}
