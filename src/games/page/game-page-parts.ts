import { isEqual } from 'es-toolkit'
import { PlayerRole } from '../../database/models/player.model'
import type { GameModel } from '../../database/models/game.model'
import type { GameSlotModel } from '../../database/models/game-slot.model'
import type { SteamId64 } from '../../shared/types/steam-id-64'
import { Tf2Team } from '../../shared/types/tf2-team'
import { players } from '../../players'
import { AdminToolbox } from '../views/html/admin-toolbox'
import { ConnectInfo } from '../views/html/connect-info'
import { DemoLink } from '../views/html/demo-link'
import { GameEventList } from '../views/html/game-event-list'
import { GameScore } from '../views/html/game-score'
import { GameSlot } from '../views/html/game-slot'
import { GameStateIndicator } from '../views/html/game-state-indicator'
import { LogsLink } from '../views/html/logs-link'

type Html = string | string[] | undefined

export interface GamePagePart {
  // a newer render of a part supersedes an older one still rendering
  key: string
  render: (game: GameModel, actor: SteamId64 | undefined) => Html | Promise<Html>
  // whom the part is re-sent to after the game changed: everyone, the given players or no one
  changed: (before: GameModel, after: GameModel) => boolean | SteamId64[]
  // a part that only grows sends what was added instead of being re-rendered
  append?: (before: GameModel, after: GameModel) => Promise<Html>
}

// The parts of a game's page that are kept live, sent whole when a client opens the page and as
// they change afterwards.
export function gamePageParts(game: GameModel): GamePagePart[] {
  return [
    {
      key: 'state',
      render: game => GameStateIndicator({ game }),
      changed: (before, after) => before.state !== after.state,
    },
    ...[Tf2Team.blu, Tf2Team.red].map((team): GamePagePart => ({
      key: `score-${team}`,
      render: game => GameScore({ game, team }),
      changed: (before, after) => before.score?.[team] !== after.score?.[team],
    })),
    {
      key: 'logs',
      render: game => LogsLink({ game }),
      changed: (before, after) => before.logsUrl !== after.logsUrl,
    },
    {
      key: 'demo',
      render: game => DemoLink({ game }),
      changed: (before, after) => before.demoUrl !== after.demoUrl,
    },
    ...game.slots.map(({ id }): GamePagePart => ({
      key: `slot-${id}`,
      render: (game, actor) => {
        const slot = game.slots.find(slot => slot.id === id)
        return slot && GameSlot({ game, slot, actor })
      },
      // the whole slot, even for a connection status change, so the newest render of it wins
      changed: (before, after) =>
        before.state !== after.state ||
        slotChanged(
          before.slots.find(slot => slot.id === id),
          after.slots.find(slot => slot.id === id),
        ),
    })),
    {
      key: 'connect-info',
      render: (game, actor) => ConnectInfo({ game, actor }),
      changed: (before, after) =>
        before.state !== after.state ||
        before.connectString !== after.connectString ||
        before.stvConnectString !== after.stvConnectString ||
        after.slots.flatMap(slot => {
          const beforeSlot = before.slots.find(({ id }) => id === slot.id)
          return connectionChanged(beforeSlot, slot)
            ? [slot.player, ...(beforeSlot ? [beforeSlot.player] : [])]
            : []
        }),
    },
    {
      key: 'admin-toolbox',
      render: async (game, actor) =>
        actor && (await players.bySteamId(actor, ['roles'])).roles.includes(PlayerRole.admin)
          ? [
              await AdminToolbox.rconConnect({ game }),
              await AdminToolbox.gameControlButtons({ game }),
            ]
          : undefined,
      changed: (before, after) =>
        before.state !== after.state || !isEqual(before.gameServer, after.gameServer),
    },
    {
      key: 'events',
      render: game => GameEventList.replace({ game }),
      changed: (before, after) => after.events.length > before.events.length,
      append: (before, after) =>
        Promise.all(
          after.events
            .slice(before.events.length)
            .map(async event => await GameEventList.append({ game: after, event })),
        ),
    },
  ]
}

function slotChanged(before: GameSlotModel | undefined, after: GameSlotModel | undefined) {
  return (
    before?.player !== after?.player ||
    before?.status !== after?.status ||
    before?.connectionStatus !== after?.connectionStatus
  )
}

function connectionChanged(before: GameSlotModel | undefined, after: GameSlotModel) {
  return (
    before?.player !== after.player ||
    before.connectionStatus !== after.connectionStatus ||
    before.shouldJoinBy?.getTime() !== after.shouldJoinBy?.getTime() ||
    before.voiceServerUrl !== after.voiceServerUrl
  )
}
