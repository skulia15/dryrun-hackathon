import React from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

// This layout acts as a passthrough for middleware to handle
// The actual HTML structure is in [locale]/layout.tsx
