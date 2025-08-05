import { createContext, ReactNode, useContext, useState } from 'react'

interface ToastContextProps {
  showToast: (message: string) => void
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined)

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [message, setMessage] = useState<string | null>(null)

  const showToast = (text: string) => {
    setMessage(text)
    setTimeout(() => setMessage(null), 2000) // auto hide after 2s
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#0061FF',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 1000,
            fontSize: '1rem',
            transition: 'opacity 0.3s ease',
          }}
        >
          {message}
        </div>
      )}
    </ToastContext.Provider>
  )
}
