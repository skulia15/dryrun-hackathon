import { EMAIL_REGEX } from '@/islandis/application/core'

export const isValidEmail = (value: string) => EMAIL_REGEX.test(value)
