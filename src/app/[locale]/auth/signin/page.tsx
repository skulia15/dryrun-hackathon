'use client'

import { FormEvent, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useParams } from 'next/navigation'
import { theme } from '@/styles'
import { Button } from '@/components/ui/Button'

export default function SignIn() {
  const [email, setEmail] = useState('test@island.is')
  const [password, setPassword] = useState('hackathon')
  const [error, setError] = useState('')
  const router = useRouter()
  const params = useParams<{ locale: string }>()
  const locale = params?.locale || 'is'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (result?.error) {
      setError('Invalid email or password')
    } else {
      router.push(`/${locale}`)
      router.refresh()
    }
  }

  return (
    <div
      style={{
        maxWidth: '400px',
        margin: '100px auto',
        padding: theme.spacing[4],
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h1
        style={{
          textAlign: 'center',
          color: theme.color.blue600,
          fontWeight: 600,
        }}
      >
        Sign In
      </h1>

      {error && (
        <div
          style={{
            backgroundColor: '#ffdddd',
            color: '#ff3b30',
            padding: theme.spacing[2],
            borderRadius: '4px',
            marginBottom: theme.spacing[3],
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: theme.spacing[3] }}>
          <label
            htmlFor="email"
            style={{
              display: 'block',
              marginBottom: theme.spacing[1],
              color: theme.color.blue600,
              fontWeight: 500,
            }}
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: theme.spacing[2],
              borderRadius: '4px',
              border: `1px solid ${theme.color.blue300}`,
              fontFamily: theme.typography.fontFamily,
            }}
            required
          />
        </div>

        <div style={{ marginBottom: theme.spacing[3] }}>
          <label
            htmlFor="password"
            style={{
              display: 'block',
              marginBottom: theme.spacing[1],
              color: theme.color.blue600,
              fontWeight: 500,
            }}
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: theme.spacing[2],
              borderRadius: '4px',
              border: `1px solid ${theme.color.blue300}`,
              fontFamily: theme.typography.fontFamily,
            }}
            required
          />
        </div>

        <Button
          type="submit"
          style={{
            width: '100%',
            padding: theme.spacing[2],
            backgroundColor: theme.color.blue600,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          Sign In
        </Button>

        <div
          style={{
            marginTop: theme.spacing[3],
            textAlign: 'center',
            fontSize: '14px',
            color: theme.color.blue600,
          }}
        >
          <p>Demo credentials (pre-filled):</p>
          <p>Email: test@island.is</p>
          <p>Password: hackathon</p>
        </div>
      </form>
    </div>
  )
}
