import { useMemo } from 'react'
import { ApolloClient, InMemoryCache, HttpLink, NormalizedCacheObject } from '@apollo/client'
import { defaultLocale } from '@/lib/i18n-utils'

let apolloClient: ApolloClient<NormalizedCacheObject> | undefined

function createApolloClient() {
  // Get the current locale from the URL
  let locale = defaultLocale
  if (typeof window !== 'undefined') {
    const path = window.location.pathname
    const localeMatch = path.match(/^\/([a-z]{2})\//)

    if (localeMatch && localeMatch[1] === 'en') {
      locale = 'en'
    }
    // Otherwise assume default locale (Icelandic)
  }

  // Create headers with locale information
  const headers = {
    'Accept-Language': locale,
    'x-locale': locale,
  }

  // Use a single GraphQL endpoint with locale in headers
  return new ApolloClient<NormalizedCacheObject>({
    ssrMode: typeof window === 'undefined',
    link: new HttpLink({
      uri: '/api/graphql',
      credentials: 'same-origin',
      headers,
    }),
    cache: new InMemoryCache(),
    connectToDevTools: process.env.NODE_ENV === 'development',
  })
}

export function initializeApollo(initialState: NormalizedCacheObject | null = null) {
  const _apolloClient = apolloClient ?? createApolloClient()

  if (initialState) {
    _apolloClient.cache.restore(initialState)
  }

  if (typeof window === 'undefined') return _apolloClient

  if (!apolloClient) apolloClient = _apolloClient

  return _apolloClient
}

export function useApollo(initialState: NormalizedCacheObject | null) {
  const store = useMemo(() => initializeApollo(initialState), [initialState])
  return store
}
