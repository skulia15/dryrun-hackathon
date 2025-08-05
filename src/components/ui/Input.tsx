import { CSSProperties, forwardRef, useState } from 'react'
import { theme } from '@/styles'
import { useToast } from '@/components/ui/ToastProvider'

type InputProps = {
  id?: string
  name: string
  label?: string
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  errorMessage?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  type?: 'text' | 'email' | 'password' | 'number'
  fullWidth?: boolean
  clearable?: boolean
  copyable?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    name,
    label,
    placeholder,
    value,
    onChange,
    errorMessage,
    helperText,
    required = false,
    disabled = false,
    type = 'text',
    fullWidth = false,
    clearable = false,
    copyable = false,
  },
  ref,
) {
  const [focused, setFocused] = useState(false)
  const [copied, setCopied] = useState(false)
  const { showToast } = useToast()
  const borderColor = errorMessage
    ? theme.color.red600
    : focused
      ? theme.color.blue400
      : theme.color.blue200

  const inputStyles: CSSProperties = {
    width: fullWidth ? '100%' : 'auto', // <-- dynamic width!!
    padding: `${theme.spacing[2]}px ${theme.spacing[3]}px`,
    paddingRight: clearable || copyable ? '3rem' : theme.spacing[3],
    borderRadius: theme.border.radius.large,
    border: `1px solid ${borderColor}`,
    backgroundColor: disabled ? theme.color.blue100 : theme.color.white,
    fontSize: theme.typography.baseFontSize,
    outline: 'none',
    color: disabled ? theme.color.dark300 : theme.color.dark400,
    transition: theme.transitions.fast,
  }

  const labelStyles: CSSProperties = {
    display: 'block',
    marginBottom: theme.spacing[1],
    fontWeight: theme.typography.headingsFontWeight,
    fontSize: theme.typography.baseFontSize,
  }

  const errorStyles: CSSProperties = {
    color: theme.color.red600,
    fontSize: theme.typography.baseFontSize * 0.9,
    marginTop: theme.spacing[1],
  }

  const helperStyles: CSSProperties = {
    color: theme.color.blue400,
    fontSize: theme.typography.baseFontSize * 0.8,
    marginTop: theme.spacing[1],
  }

  const handleClear = () => {
    const syntheticEvent = {
      target: { value: '' },
    } as unknown as React.ChangeEvent<HTMLInputElement>
    onChange(syntheticEvent)
  }

  const handleCopy = () => {
    if (!navigator.clipboard) {
      console.warn('Clipboard API not available')
      return
    }
    navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000) // reset after 2 seconds
    showToast('Copied to clipboard!')
  }

  return (
    <div style={{ marginBottom: theme.spacing[4] }}>
      {label && (
        <label htmlFor={id || name} style={labelStyles}>
          {label} {required && '*'}
        </label>
      )}

      {/* Inline-block wrapper */}
      <div
        style={{
          position: 'relative',
          display: fullWidth ? 'block' : 'inline-block', // <-- Important
          width: fullWidth ? '100%' : 'auto', // <-- Important
        }}
      >
        <input
          id={id || name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          type={type}
          required={required}
          disabled={disabled}
          ref={ref}
          style={inputStyles}
        />

        {/* Clear button */}
        {clearable && value && (
          <button
            type="button"
            onClick={handleClear}
            style={{
              position: 'absolute',
              right: copyable ? '2.5rem' : '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: 18,
              color: theme.color.blue600,
              padding: 0,
            }}
          >
            ✕
          </button>
        )}

        {/* Copy button */}
        {copyable && (
          <button
            type="button"
            onClick={handleCopy}
            style={{
              position: 'absolute',
              right: '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: 18,
              color: copied ? theme.color.mint600 : theme.color.blue600,
              padding: 0,
            }}
          >
            {copied ? '✅' : '📋'}
          </button>
        )}
      </div>

      {errorMessage && <div style={errorStyles}>{errorMessage}</div>}
      {!errorMessage && helperText && <div style={helperStyles}>{helperText}</div>}
    </div>
  )
})
