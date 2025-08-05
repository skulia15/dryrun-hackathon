'use client'

import { ApolloProvider } from '@apollo/client'
import { useApollo } from '@/lib/apolloClient'
import { ToastProvider } from '@/components/ui/ToastProvider'
import { SessionProvider } from 'next-auth/react'

export default function Providers({
  children,
  pageProps = {},
}: {
  children: React.ReactNode
  pageProps?: any // eslint-disable-line @typescript-eslint/no-explicit-any
}) {
  const apolloClient = useApollo(pageProps.initialApolloState)

  return (
    <SessionProvider>
      <ApolloProvider client={apolloClient}>
        <ToastProvider>{children}</ToastProvider>
      </ApolloProvider>
    </SessionProvider>
  )
}
