import { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import Providers from '../providers'
import { ClientI18nProvider } from '@/components/i18n/ClientI18nProvider'
import { getTranslations } from '../i18n'
import { locales } from '@/lib/i18n-utils'
import { IBM_Plex_Sans } from 'next/font/google'
import '@/styles/globals.css'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { LayoutWrapper } from './components/layout/LayoutWrapper'
import { MainContent } from './components/layout/MainContent'

// Load IBM Plex Sans font
const ibmPlexSans = IBM_Plex_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ibm-plex-sans',
})

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  // Await the params object first
  const resolvedParams = await params
  const locale = resolvedParams.locale

  // Get translations for metadata using getTranslations
  const translations = await getTranslations(locale)

  return {
    title: translations['title'] || 'Hackathon App',
    description: translations['description'] || 'A localized Next.js app',
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  // Await the params object first
  const resolvedParams = await params
  const locale = resolvedParams.locale

  // Validate locale - show 404 if not supported
  if (!locales.includes(locale)) {
    notFound()
  }

  return (
    <html lang={locale} className={ibmPlexSans.className}>
      <body>
        <ClientI18nProvider locale={locale}>
          <Providers>
            <LayoutWrapper>
              <Header />
              <MainContent>{children}</MainContent>
              <Footer />
            </LayoutWrapper>
          </Providers>
        </ClientI18nProvider>
      </body>
    </html>
  )
}
