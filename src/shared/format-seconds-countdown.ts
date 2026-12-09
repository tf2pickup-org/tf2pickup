import { millisecondsToSeconds } from 'date-fns'

export function formatSecondsCountdown(remainingMs: number): string {
  const seconds = millisecondsToSeconds(remainingMs)
  return `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`
}
