import { collections } from '../../database/collections'
import type { Gateway } from '../../websocket/gateway'
import type { AppWebSocket } from '../../websocket/types'
import { gamePageParts } from './game-page-parts'
import { gamePageUrl } from './game-page-url'

// Brings a client that just opened a game page up to date, covering whatever changed while its
// socket was down: sync only sends changes, so those would otherwise be lost. Parts are keyed like
// sync's, so a change synced while this renders is not overwritten by this older render.
export async function render(gateway: Gateway, socket: AppWebSocket) {
  const client = gateway.to({ socket })
  const number = gamePageUrl.parse(socket.currentUrl)
  if (number === undefined) {
    return
  }

  const game = await collections.games.findOne({ number })
  if (!game) {
    return
  }

  client.sendAll(
    gamePageParts(game).map(({ key, render }) => ({ key, message: actor => render(game, actor) })),
  )
}
