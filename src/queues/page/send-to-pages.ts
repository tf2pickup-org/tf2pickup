import type { Gateway } from '../../websocket/gateway'
import type { PlayerModel } from '../../database/models/player.model'
import type { SteamId64 } from '../../shared/types/steam-id-64'
import { collections } from '../../database/collections'

type QueuePageActor = Pick<
  PlayerModel,
  'steamId' | 'hasAcceptedRules' | 'bans' | 'activeGame' | 'skill' | 'verified' | 'roles'
>

export interface Viewer {
  steamId: SteamId64 | undefined
  actor: () => Promise<QueuePageActor | undefined>
}

// renders nothing when its target is not on this viewer's page
type Html = string | false | undefined
export interface Fragment {
  // a newer render of a keyed fragment supersedes an older one still rendering; appends have none
  key?: string
  render: (viewer: Viewer) => Html | Promise<Html>
}

type Target = ReturnType<Gateway['to']>

export function sendToPages(target: Target, fragments: Fragment[], players?: SteamId64[]) {
  if (fragments.length === 0) {
    return
  }

  const to = players ? target.to({ players }) : target
  let actors: Promise<Map<SteamId64, QueuePageActor>> | undefined
  const viewer = (steamId: SteamId64 | undefined): Viewer => ({
    steamId,
    actor: async () =>
      steamId ? (await (actors ??= fetchActors(to.players()))).get(steamId) : undefined,
  })

  for (const { key, render } of fragments) {
    to.send(
      async steamId => {
        const html = await render(viewer(steamId))
        return html === false ? undefined : html
      },
      key ? { key } : {},
    )
  }
}

async function fetchActors(steamIds: SteamId64[]): Promise<Map<SteamId64, QueuePageActor>> {
  const actors = await collections.players
    .find<QueuePageActor>(
      { steamId: { $in: steamIds } },
      {
        projection: {
          steamId: 1,
          hasAcceptedRules: 1,
          bans: 1,
          activeGame: 1,
          skill: 1,
          verified: 1,
          roles: 1,
        },
      },
    )
    .toArray()
  return new Map(actors.map(actor => [actor.steamId, actor]))
}
