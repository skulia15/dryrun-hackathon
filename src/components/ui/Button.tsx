import { ReactNode, CSSProperties } from 'react'
import { theme } from '@/styles'

type ButtonVariant = 'primary' | 'ghost'
type ButtonSize = 'small' | 'default'

type ButtonProps = {
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  style?: CSSProperties // <-- 👈 add this line
}

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'default',
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
}: ButtonProps) {
  const backgroundColor = variant === 'primary' ? theme.color.blue600 : 'transparent'

  const color = variant === 'primary' ? theme.color.white : theme.color.blue600

  const paddingY = size === 'small' ? theme.spacing[1] : theme.spacing[2]
  const paddingX = size === 'small' ? theme.spacing[2] : theme.spacing[4]

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        backgroundColor,
        color,
        border: variant === 'ghost' ? `1px solid ${theme.color.blue600}` : 'none',
        borderRadius: theme.border.radius.large,
        padding: `${paddingY}px ${paddingX}px`,
        fontSize:
          size === 'small' ? theme.typography.baseFontSize * 0.9 : theme.typography.baseFontSize,
        width: fullWidth ? '100%' : 'auto',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: theme.transitions.fast,
        ...style, // <-- 👈 add style merge here!
      }}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}
