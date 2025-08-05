'use client'

import { useSession, signOut } from 'next-auth/react'
import { theme } from '@/styles'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export function AuthButton() {
  // Get current locale from params
  const params = useParams<{ locale: string }>()
  const locale = params?.locale || 'is'

  // Adding options to make it not throw on missing session
  const { data: session, status } = useSession({
    required: false,
  })

  // Check if authentication is still loading
  if (status === 'loading') {
    return (
      <Button
        style={{
          backgroundColor: theme.color.white,
          color: theme.color.white,
          border: theme.color.backgroundBrand,
          borderRadius: '12px',
          padding: '0.6rem 1rem',
          fontWeight: 'bold',
          fontSize: '0.9rem',
          cursor: 'default',
          transition: 'all 0.3s ease',
        }}
      >
        Loading...
      </Button>
    )
  }

  // Handle authenticated state
  if (session) {
    return (
      <Button
        onClick={() => signOut({ callbackUrl: `/${locale}` })}
        style={{
          backgroundColor: theme.color.red600,
          color: theme.color.white,
          fontFamily: theme.typography.fontFamily,
          border: theme.color.backgroundBrand,
          padding: '0.6rem 1rem',
          fontWeight: 'bold',
          fontSize: '0.9rem',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          borderRadius: '4px',
        }}
      >
        Logout ({session.user?.name || 'User'})
      </Button>
    )
  }

  // Handle unauthenticated state
  return (
    <Link href={`/${locale}/auth/signin`} passHref>
      <Button
        style={{
          backgroundColor: theme.color.white,
          color: theme.color.black,
          border: theme.color.backgroundBrand,
          borderRadius: '4px',
          padding: '0.6rem 1rem',
          fontWeight: 'bold',
          fontSize: '0.9rem',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
      >
        Login
      </Button>
    </Link>
  )
}
