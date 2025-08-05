import { ReactNode } from 'react'
import { theme } from '@/styles'

export interface MainContentProps {
  children: ReactNode
}

export function MainContent({ children }: MainContentProps) {
  return (
    <main
      style={{
        flex: 1,
        padding: theme.spacing[4],
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
      }}
    >
      {children}
    </main>
  )
}
