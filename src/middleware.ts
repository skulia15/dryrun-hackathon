import { NextRequest, NextResponse } from 'next/server'
import { locales, defaultLocale } from '@/lib/i18n-utils'
import { getToken } from 'next-auth/jwt'

// Paths that should be excluded from locale detection
const PUBLIC_FILE = /\.(.*)$/
const EXCLUDED_PATHS = ['/api/', '/favicon.ico', '/_next/']

// Routes that require authentication
const protectedRoutes = ['/profile', `/${defaultLocale}/profile`]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip locale handling for excluded paths
  if (PUBLIC_FILE.test(pathname) || EXCLUDED_PATHS.some((path) => pathname.startsWith(path))) {
    return
  }

  // Check if the pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  )

  // Special case: remove the default locale prefix if present
  if (pathname.startsWith(`/${defaultLocale}/`)) {
    return NextResponse.redirect(new URL(pathname.replace(`/${defaultLocale}/`, '/'), request.url))
  }

  // For paths without a locale (and not excluded)
  if (!pathnameHasLocale) {
    // Get the user's preferred locale from cookie or default
    const preferredLocale = request.cookies.get('NEXT_LOCALE')?.value || defaultLocale

    // If the preferred locale is not the default, redirect to add prefix
    if (preferredLocale !== defaultLocale) {
      return NextResponse.redirect(new URL(`/${preferredLocale}${pathname}`, request.url))
    }

    // For default locale, internally rewrite to include locale
    // but keep URL clean for users
    const url = request.nextUrl.clone()
    url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
    return NextResponse.rewrite(url)
  }

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  )

  // Skip auth check for non-protected routes
  if (!isProtectedRoute) {
    return NextResponse.next()
  }

  // Authentication check for protected routes
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  })

  // If there's no token, redirect to login
  if (!token) {
    // Redirect to home page in the same locale
    const locale = pathname.split('/')[1]
    const url = new URL(locale && locales.includes(locale) ? `/${locale}` : '/', request.url)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  // Matcher to include all localized and non-localized routes
  matcher: ['/((?!api/|_next/|.*\\..*).*)', '/profile', '/profile/:path*'],
}
