import { NextRequest, NextResponse } from 'next/server'
import { dbHealthCheck } from '@/lib/db/health'
import { createInternalError, errorHandlerMiddleware } from '@/lib/middleware/error-handling'

/**
 * Health check endpoint
 *
 * @returns Status of the API and its dependencies
 */
export async function GET(request: NextRequest) {
  return errorHandlerMiddleware(request, async () => {
    const status = await dbHealthCheck()

    if (!status.ok) {
      return createInternalError(
        `Database health check failed: ${(status.error as Error)?.message}`,
      )
    }

    return NextResponse.json({ status: 'ok' }, { status: 200 })
  })
}
