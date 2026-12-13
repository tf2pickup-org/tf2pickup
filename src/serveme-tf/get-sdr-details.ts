import type { Reservation } from '@tf2pickup-org/serveme-tf-client'
import { secondsToMilliseconds } from 'date-fns'
import { withTimeout } from 'es-toolkit'
import { logger } from '../logger'

export async function getSdrDetails(
  reservation: Pick<Reservation, 'id' | 'sdr' | 'server' | 'refresh'>,
) {
  const { sdr } = reservation
  if (sdr?.final) return sdr
  if (!reservation.server.sdr && !sdr?.ip) return null

  // A server can be ready before its relay. Check once after RCON setup, without
  // making launch depend on a successful second request.
  try {
    const refreshed = await withTimeout(() => reservation.refresh(), secondsToMilliseconds(2))
    return refreshed.sdr
  } catch {
    logger.warn({ reservationId: reservation.id }, 'could not refresh serveme.tf SDR details')
    return null
  }
}
