import { z } from 'zod'

// What to tell the admin about a failed action; rethrows what isn't their mistake.
export function adminError(error: unknown): string {
  if (
    error instanceof Error &&
    'statusCode' in error &&
    typeof error.statusCode === 'number' &&
    error.statusCode < 500
  ) {
    return error.message
  }
  if (error instanceof z.ZodError) {
    return error.issues.map(({ message }) => message).join(', ')
  }
  throw error
}
