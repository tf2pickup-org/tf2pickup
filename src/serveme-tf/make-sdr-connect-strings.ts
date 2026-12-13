import { isIPv4 } from 'node:net'
import type { SdrDetails } from '@tf2pickup-org/serveme-tf-client'
import { makeConnectString } from '../games/make-connect-string'
import type { GameModel } from '../database/models/game.model'

export async function makeSdrConnectStrings(
  sdr: SdrDetails | null,
  password: string,
  stvPassword: string | undefined,
) {
  const strings: Pick<GameModel, 'sdrConnectString' | 'sdrStvConnectString'> = {}
  // Until final, serveme.tf can return the previous reservation's relay address.
  if (!sdr?.final || !isIPv4(sdr.ip)) return strings

  if (validPort(sdr.port)) {
    strings.sdrConnectString = await makeConnectString({
      address: sdr.ip,
      port: sdr.port,
      password,
    })
  }
  if (validPort(sdr.tvPort)) {
    strings.sdrStvConnectString = await makeConnectString({
      address: sdr.ip,
      port: sdr.tvPort,
      password: stvPassword,
    })
  }
  return strings
}

function validPort(port: string) {
  return /^\d+$/.test(port) && Number(port) > 0 && Number(port) <= 65535
}
