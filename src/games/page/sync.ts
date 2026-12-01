import type { GameModel } from '../../database/models/game.model'
import type { Gateway } from '../../websocket/gateway'
import { gamePageParts } from './game-page-parts'
import { gamePageUrl } from './game-page-url'

// Brings the clients on a game's page up to date with a change to the game. Each part is keyed, so
// a slow render of an older version can't land after a newer one.
export function sync(gateway: Gateway, before: GameModel, after: GameModel) {
  for (const { key, render, changed, append } of gamePageParts(after)) {
    const to = changed(before, after)
    if (to === false || (to !== true && to.length === 0)) {
      continue
    }

    const page = gateway.to({ url: gamePageUrl(after.number) })
    const target = to === true ? page : page.to({ players: to })
    if (append) {
      // appends never supersede one another
      target.send(() => append(before, after))
    } else {
      target.send(actor => render(after, actor), { key })
    }
  }
}
