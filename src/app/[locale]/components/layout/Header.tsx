'use client'

import { theme } from '@/styles'
import { AuthButton } from './AuthButton'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header() {
  return (
    <header
      style={{
        width: '100%',
        padding: theme.spacing[3],
        backgroundColor: theme.color.blue600,
        color: theme.color.white,
        height: theme.headerHeight.large,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <h1 style={{ margin: 0, fontSize: theme.typography.baseFontSize * 1.5 }}>
        Hackathon Dryrun 🚀
      </h1>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <AuthButton />
        <LanguageSwitcher />
      </div>
    </header>
  )
}
