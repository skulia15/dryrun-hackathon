import { locales, defaultLocale } from '@/lib/i18n-utils'

// Server-side i18n loader
export async function getTranslations(locale: string, namespace: string = 'common') {
  // Validate locale to prevent favicon.ico issues
  if (!locale || !locales.includes(locale)) {
    console.warn(`Invalid locale requested: ${locale}, defaulting to '${defaultLocale}'`)
    locale = defaultLocale
  }

  try {
    return await import(`../../public/locales/${locale}/${namespace}.json`).then(
      (module) => module.default || module,
    )
  } catch (error) {
    console.error(`Failed to load translations for ${locale}/${namespace}`, error)
    // Fallback to a basic empty translations object
    return {}
  }
}

export async function useTranslation(locale: string, ns: string = 'common') {
  const translations = await getTranslations(locale, ns)

  return {
    t: (key: string) => translations[key] || key,
  }
}
