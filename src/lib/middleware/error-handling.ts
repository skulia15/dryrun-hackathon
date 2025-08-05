import { NextRequest, NextResponse } from 'next/server'

/**
 * Interface defining the Problem Details object structure as per RFC7807
 */
export interface ProblemDetails {
  type: string
  title?: string
  status: number
  detail?: string
  instance?: string
  [key: string]: any // For extensions
}

/**
 * Constants for error types
 */
export const ERROR_TYPES = {
  AUTHENTICATION: 'https://example.com/errors/auth-failed',
  VALIDATION: 'https://example.com/errors/validation',
  NOT_FOUND: 'https://example.com/errors/not-found',
  FORBIDDEN: 'https://example.com/errors/forbidden',
  INTERNAL: 'https://example.com/errors/internal',
}

/**
 * Create a Problem Details error response
 * @param problem The problem details object
 * @returns NextResponse with proper formatting
 */
export function createProblemResponse(problem: ProblemDetails): NextResponse {
  return NextResponse.json(problem, {
    status: problem.status,
    headers: {
      'Content-Type': 'application/problem+json',
    },
  })
}

/**
 * Create an authentication error response
 * @param detail Optional detailed error message
 * @returns Formatted problem details response
 */
export function createAuthError(detail?: string): NextResponse {
  return createProblemResponse({
    type: ERROR_TYPES.AUTHENTICATION,
    title: 'Authentication Failed',
    status: 401,
    detail: detail || 'Invalid credentials or missing authentication',
  })
}

/**
 * Create a forbidden error response
 * @param detail Optional detailed error message
 * @returns Formatted problem details response
 */
export function createForbiddenError(detail?: string): NextResponse {
  return createProblemResponse({
    type: ERROR_TYPES.FORBIDDEN,
    title: 'Permission Denied',
    status: 403,
    detail: detail || 'You do not have permission to access this resource',
  })
}

/**
 * Create a not found error response
 * @param detail Optional detailed error message
 * @returns Formatted problem details response
 */
export function createNotFoundError(detail?: string): NextResponse {
  return createProblemResponse({
    type: ERROR_TYPES.NOT_FOUND,
    title: 'Resource Not Found',
    status: 404,
    detail: detail || 'The requested resource could not be found',
  })
}

/**
 * Create a validation error response
 * @param detail Optional detailed error message
 * @param validationErrors Optional validation error details
 * @returns Formatted problem details response
 */
export function createValidationError(
  detail?: string,
  validationErrors?: Record<string, string[]>,
): NextResponse {
  return createProblemResponse({
    type: ERROR_TYPES.VALIDATION,
    title: 'Validation Error',
    status: 400,
    detail: detail || 'The request data failed validation',
    ...(validationErrors && { validationErrors }),
  })
}

/**
 * Create an internal server error response
 * @param detail Optional detailed error message
 * @param traceId Optional error trace ID for logging
 * @returns Formatted problem details response
 */
export function createInternalError(detail?: string, traceId?: string): NextResponse {
  return createProblemResponse({
    type: ERROR_TYPES.INTERNAL,
    title: 'Internal Server Error',
    status: 500,
    detail: detail || 'An unexpected error occurred',
    ...(traceId && { traceId }),
  })
}

/**
 * Error handling middleware
 * Catches errors and formats them according to Problem Details spec
 */
export async function errorHandlerMiddleware(
  request: NextRequest,
  handler: () => Promise<NextResponse>,
): Promise<NextResponse> {
  try {
    return await handler()
  } catch (error) {
    console.error('API Error:', error)

    // Generate a trace ID for the error
    const traceId = `err-${Date.now()}-${Math.random().toString(36).substring(2, 10)}`

    if (error instanceof Error) {
      return createInternalError(
        process.env.NODE_ENV === 'production' ? 'An unexpected error occurred' : error.message,
        traceId,
      )
    }

    return createInternalError('An unknown error occurred', traceId)
  }
}
