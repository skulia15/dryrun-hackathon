'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { useTranslation } from 'react-i18next'
import { theme } from '@/styles'

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { i18n } = useTranslation()

  // Current locale from i18n
  const currentLocale = i18n.language

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(`/${currentLocale}`)
    }
  }, [status, router, currentLocale])

  if (status === 'loading') {
    return <div>Loading...</div>
  }

  if (!session) {
    return null
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: theme.spacing[6] }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: theme.spacing[6],
        }}
      >
        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: theme.typography.semiBold,
          }}
        >
          Profile - Mocked
        </h1>
        <Link href={`/${currentLocale}`}>
          <Button>Back to Home</Button>
        </Link>
      </div>

      <div
        style={{
          backgroundColor: theme.color.white,
          boxShadow: theme.shadows.medium,
          borderRadius: theme.border.radius.large,
          padding: theme.spacing[6],
          maxWidth: 500,
        }}
      >
        <h2
          style={{
            fontSize: theme.typography.baseFontSize,
            fontWeight: theme.typography.semiBold,
            marginBottom: theme.spacing[4],
          }}
        >
          User Information
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing[4] }}>
          <div>
            <p style={{ fontSize: '0.875rem', color: theme.color.dark300 }}>Name</p>
            <p style={{ fontWeight: theme.typography.medium }}>{session.user.name}</p>
          </div>

          <div>
            <p style={{ fontSize: '0.875rem', color: theme.color.dark300 }}>Email</p>
            <p style={{ fontWeight: theme.typography.medium }}>{session.user.email}</p>
          </div>

          <div>
            <p style={{ fontSize: '0.875rem', color: theme.color.dark300 }}>National ID</p>
            <p style={{ fontWeight: theme.typography.medium }}>{session.user.nationalId}</p>
          </div>

          <div>
            <p style={{ fontSize: '0.875rem', color: theme.color.dark300 }}>Access Scope</p>
            <p style={{ fontWeight: theme.typography.medium }}>{session.scope}</p>
          </div>

          <div>
            <p style={{ fontSize: '0.875rem', color: theme.color.dark300 }}>Session Expires In</p>
            <p style={{ fontWeight: theme.typography.medium }}>{session.expires_in} seconds</p>
          </div>
        </div>
      </div>
    </div>
  )
}
