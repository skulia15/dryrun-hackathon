'use client'

import { useParams, usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { locales, defaultLocale, getLocalizedUrl } from '@/lib/i18n-utils'

const localeInfo = [
  { code: 'is', label: 'Íslenska', flagSrc: '/flags/is.svg' },
  { code: 'en', label: 'English', flagSrc: '/flags/gb.svg' },
]

export const LanguageSwitcher = () => {
  const params = useParams<{ locale: string }>()
  const pathname = usePathname() || '/'
  const currentLocale = params.locale || defaultLocale

  // Function to get the path without the locale prefix
  const getPathWithoutLocale = () => {
    if (!pathname) return '/'

    // If we're on a localized route, remove the locale prefix
    const segments = pathname.split('/')
    if (segments.length > 1 && locales.includes(segments[1])) {
      return '/' + segments.slice(2).join('/')
    }

    // Otherwise, return the original path
    return pathname
  }

  const pathWithoutLocale = getPathWithoutLocale()

  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {localeInfo.map(({ code, label, flagSrc }) => {
        const isActive = code === currentLocale

        // Generate the correct path for this locale
        const localePath =
          code === defaultLocale
            ? pathWithoutLocale === '/'
              ? '/'
              : pathWithoutLocale
            : getLocalizedUrl(pathWithoutLocale, code)

        return (
          <Link
            key={code}
            href={localePath}
            style={{
              backgroundColor: isActive ? '#ffffff' : 'transparent',
              color: isActive ? '#003399' : 'white',
              border: isActive ? '2px solid #003399' : '1px solid white',
              borderRadius: '12px',
              padding: '0.4rem 0.6rem',
              fontWeight: isActive ? 'bold' : 'normal',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textDecoration: 'none',
            }}
          >
            <Image src={flagSrc} alt={label} width={24} height={16} />
            {label}
          </Link>
        )
      })}
    </div>
  )
}
