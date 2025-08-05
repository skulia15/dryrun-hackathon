import { ApolloServer } from '@apollo/server'
import { startServerAndCreateNextHandler } from '@as-integrations/next'
import { NextRequest, NextResponse } from 'next/server'
import { schema } from '@/graphql/schema'
import { dbReady } from '@/lib/db/init'
// Define your default locale
const defaultLocale = 'is'

// Helper function to detect locale from the request
function getLocaleFromRequest(request: NextRequest): string {
  // Check Accept-Language header
  const acceptLanguage = request.headers.get('Accept-Language')
  if (acceptLanguage) {
    if (acceptLanguage.startsWith('en')) return 'en'
    if (acceptLanguage.startsWith('is')) return 'is'
  }

  // Check custom header
  const localeHeader = request.headers.get('x-locale')
  if (localeHeader === 'en' || localeHeader === 'is') {
    return localeHeader
  }

  // Default to Icelandic
  return defaultLocale
}

// Create Apollo Server instance with our merged schema
const server = new ApolloServer({
  schema,
  // Optional formatting for errors
  formatError: (formattedError, error) => {
    console.error('GraphQL Error:', error)
    return formattedError
  },
})

// Create handler with context including locale
const handler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async (req) => {
    const locale = getLocaleFromRequest(req)

    return {
      req,
      locale,
    }
  },
})

// Export handler for both GET and POST methods
export async function GET(req: NextRequest) {
  await dbReady
  // For GraphQL playground or simple health check
  const response = await handler(req)
  // Add locale header to response
  const locale = getLocaleFromRequest(req)
  response.headers.set('x-locale', locale)
  return response
}

export async function POST(req: NextRequest) {
  await dbReady
  const response = await handler(req)
  // Add locale header to response
  const locale = getLocaleFromRequest(req)
  response.headers.set('x-locale', locale)
  return response
}
