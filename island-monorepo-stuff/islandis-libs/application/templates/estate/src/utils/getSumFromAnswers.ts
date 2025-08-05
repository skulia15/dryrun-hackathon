import { getValueViaPath } from '@/islandis/application/core'
import { Application, RecordObject } from '@/islandis/application/types'
import { formatCurrency } from '@/islandis/application/ui-components'

export const getSumFromAnswers = <T = unknown>(
  answers: Application['answers'],
  path: string,
  field: string,
  fn?: (item: T) => boolean,
): string | null => {
  let arr: T[] = getValueViaPath(answers, path) ?? []

  if (Array.isArray(arr)) {
    if (fn) {
      arr = arr.filter(fn)
    }

    const value = arr.reduce((acc, cur) => {
      const val = (getValueViaPath(cur as RecordObject, field) as number) ?? 0
      return acc + Number(val)
    }, 0)

    if (value && value > 0) {
      return formatCurrency(String(value))
    }
  }

  return ''
}
