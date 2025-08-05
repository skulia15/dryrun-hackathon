import { CSSProperties, forwardRef, useState, useEffect, useRef } from 'react'
import { theme } from '@/styles'

type TextareaProps = {
  id?: string
  name: string
  label?: string
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  errorMessage?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  fullWidth?: boolean
  autoExpand?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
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
    fullWidth = false,
    autoExpand = true,
  },
  ref,
) {
  const [focused, setFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const borderColor = errorMessage
    ? theme.color.red600
    : focused
      ? theme.color.blue400
      : theme.color.blue200

  const textareaStyles: CSSProperties = {
    width: fullWidth ? '100%' : 'auto',
    padding: `${theme.spacing[2]}px ${theme.spacing[3]}px`,
    borderRadius: theme.border.radius.large,
    border: `1px solid ${borderColor}`,
    backgroundColor: disabled ? theme.color.blue100 : theme.color.white,
    fontSize: theme.typography.baseFontSize,
    outline: 'none',
    color: disabled ? theme.color.dark300 : theme.color.dark400,
    transition: theme.transitions.fast,
    resize: 'vertical',
    minHeight: '120px',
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

  useEffect(() => {
    if (autoExpand && textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [value, autoExpand])

  return (
    <div style={{ marginBottom: theme.spacing[4] }}>
      {label && (
        <label htmlFor={id || name} style={labelStyles}>
          {label} {required && '*'}
        </label>
      )}
      <textarea
        id={id || name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        disabled={disabled}
        ref={(el) => {
          textareaRef.current = el
          if (typeof ref === 'function') {
            ref(el)
          } else if (ref) {
            ;(ref as React.RefObject<HTMLTextAreaElement | null>).current = el
          }
        }}
        style={textareaStyles}
      />
      {errorMessage && <div style={errorStyles}>{errorMessage}</div>}
      {!errorMessage && helperText && <div style={helperStyles}>{helperText}</div>}
    </div>
  )
})
