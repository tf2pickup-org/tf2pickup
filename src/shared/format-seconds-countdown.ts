import { secondsToMilliseconds } from 'date-fns'

export function formatSecondsCountdown(remainingMs: number): string {
  const seconds = Math.ceil(remainingMs / secondsToMilliseconds(1))
  return `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`
}
