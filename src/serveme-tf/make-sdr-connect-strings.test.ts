import { describe, expect, it, vi } from 'vitest'
import { makeSdrConnectStrings } from './make-sdr-connect-strings'

vi.mock('../logger', () => ({ logger: { error: vi.fn() } }))

const sdr = { ip: '169.254.1.2', port: '30001', tvPort: '30002', final: true }

describe('makeSdrConnectStrings', () => {
  it('uses the respective relay ports and configured passwords', async () => {
    expect(await makeSdrConnectStrings(sdr, 'game', 'tv')).toEqual({
      sdrConnectString: 'connect 169.254.1.2:30001; password game',
      sdrStvConnectString: 'connect 169.254.1.2:30002; password tv',
    })
  })

  it.each([null, { ...sdr, final: false }, { ...sdr, ip: '' }])(
    'ignores absent or provisional relay details %j',
    async details => {
      expect(await makeSdrConnectStrings(details, 'game', 'tv')).toEqual({})
    },
  )

  it('omits invalid ports and supports passwordless SourceTV', async () => {
    expect(await makeSdrConnectStrings({ ...sdr, port: '0' }, 'game', undefined)).toEqual({
      sdrStvConnectString: 'connect 169.254.1.2:30002',
    })
  })
})
