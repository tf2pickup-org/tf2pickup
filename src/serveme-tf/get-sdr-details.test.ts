import { describe, expect, it, vi } from 'vitest'
import type { Reservation } from '@tf2pickup-org/serveme-tf-client'
import { getSdrDetails } from './get-sdr-details'

vi.mock('../logger', () => ({ logger: { warn: vi.fn() } }))

const sdr = { ip: '169.254.1.2', port: '30001', tvPort: '30002', final: true }

describe('getSdrDetails', () => {
  it('refreshes a provisional address after server configuration', async () => {
    const reservation = {
      id: 1,
      server: { sdr: true } as Reservation['server'],
      sdr: { ...sdr, ip: '169.254.9.9', final: false },
      refresh: vi.fn().mockResolvedValue({ sdr }),
    }
    expect(await getSdrDetails(reservation)).toEqual(sdr)
  })

  it('allows direct launch when the optional refresh fails', async () => {
    expect(
      await getSdrDetails({
        id: 1,
        server: { sdr: true } as Reservation['server'],
        sdr: null,
        refresh: vi.fn().mockRejectedValue(new Error('unavailable')),
      }),
    ).toBeNull()
  })

  it('skips the refresh for non-SDR servers and confirmed addresses', async () => {
    const reservation = { id: 1, server: { sdr: false } as Reservation['server'], refresh: vi.fn() }
    expect(await getSdrDetails({ ...reservation, sdr: null })).toBeNull()
    expect(await getSdrDetails({ ...reservation, sdr })).toEqual(sdr)
    expect(reservation.refresh).toHaveBeenCalledTimes(0)
  })
})
