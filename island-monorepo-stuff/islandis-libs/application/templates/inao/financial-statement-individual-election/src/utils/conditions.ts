import { FormValue } from '@/islandis/application/types'
import { LESS, GREATER } from './constants'
import { getValueViaPath } from '@/islandis/application/core'

export const isLessThanIncomeLimit = (answers: FormValue) =>
  getValueViaPath(answers, 'incomeLimit.limit') === LESS

export const isGreaterThanIncomeLimit = (answers: FormValue) =>
  getValueViaPath(answers, 'incomeLimit.limit') === GREATER
