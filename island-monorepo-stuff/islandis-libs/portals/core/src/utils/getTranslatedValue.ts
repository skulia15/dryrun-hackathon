import { AuthAdminTranslatedValue } from '@/islandis/api/schema'

export const getTranslatedValue = (
  translatedValue: AuthAdminTranslatedValue[],
  locale: string,
) => translatedValue.find(({ locale: l }) => l === locale)?.value || ''
