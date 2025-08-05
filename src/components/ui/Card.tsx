import React from 'react'
import { theme } from '@/styles'

// TODO: USE ISLAND UI CARD
type CardProps = {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      style={{
        backgroundColor: theme.color.white,
        boxShadow: theme.shadows.medium,
        borderRadius: theme.border.radius.large,
        padding: className.includes('p-6') ? theme.spacing[6] : undefined,
      }}
      className={className}
    >
      {children}
    </div>
  )
}
