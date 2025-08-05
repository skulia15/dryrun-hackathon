'use client'

import { ReactNode } from 'react'
import { theme } from '@/styles'

export interface LayoutWrapperProps {
  children: ReactNode
  customStyles?: React.CSSProperties
}

export function LayoutWrapper({ children, customStyles = {} }: LayoutWrapperProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        fontFamily: theme.typography.fontFamily,
        backgroundColor: theme.color.blue100,
        color: theme.color.blue600,
        ...customStyles,
      }}
    >
      {children}
    </div>
  )
}
