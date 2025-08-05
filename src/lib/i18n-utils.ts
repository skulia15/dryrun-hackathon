// Supported locales
export const locales = ['is', 'en']
export const defaultLocale = 'is'

/**
 * Checks if the path includes a locale
 */
export function pathnameHasLocale(pathname: string) {
  return locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))
}

/**
 * Removes the locale prefix from a path
 */
export function removeLocalePrefix(pathname: string, locale: string) {
  return pathname.replace(new RegExp(`^/${locale}(/)?`), '/')
}

/**
 * Gets the locale from a pathname
 */
export function getLocaleFromPathname(pathname: string): string | undefined {
  const segments = pathname.split('/')
  const firstSegment = segments[1] // After the first slash

  if (locales.includes(firstSegment)) {
    return firstSegment
  }

  return undefined
}

/**
 * Formats a URL based on locale
 * - Default locale (is): no prefix needed
 * - Other locales: add prefix
 */
export function getLocalizedUrl(path: string, locale: string): string {
  // Remove any leading slashes
  const cleanPath = path.startsWith('/') ? path.slice(1) : path

  // Default locale doesn't need a prefix
  if (locale === defaultLocale) {
    return `/${cleanPath}`
  }

  // Other locales need a prefix
  return `/${locale}/${cleanPath}`
}
