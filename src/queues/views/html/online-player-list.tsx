import { collections } from '../../../database/collections'
import { playerAvatarUrl } from '../../../shared/player-avatar-url'
import { PlayerRole } from '../../../database/models/player.model'
import type { SteamId64 } from '../../../shared/types/steam-id-64'

interface OnlinePlayer {
  steamId: SteamId64
  name: string
  avatar?: string
  // Optional: players already online before this field shipped lack roles until they reconnect.
  roles?: PlayerRole[]
}

export async function OnlinePlayerList() {
  const onlinePlayers = await collections.onlinePlayers
    .find({})
    .sort({ name: 1 })
    .collation({ locale: 'en', caseLevel: true })
    .project<OnlinePlayer>({ _id: 0, steamId: 1, name: 1, avatar: 1, roles: 1 })
    .toArray()

  return (
    <ul class="online-player-list fade-scroll" id="online-player-list" data-fade-scroll>
      {onlinePlayers.map(player => {
        const isAdmin = player.roles?.includes(PlayerRole.admin) ?? false
        return (
          <li>
            <a
              href={`/players/${player.steamId}`}
              class={isAdmin ? 'admin' : undefined}
              preload="mousedown"
            >
              <img
                src={player.avatar ?? playerAvatarUrl(undefined, 'small')}
                width="32"
                height="32"
                alt=""
                loading="lazy"
                class="online-avatar lg:hidden"
              />
              <span class="online-name" safe>
                {player.name}
              </span>
              <span class="online-you lg:hidden" hidden>
                (you)
              </span>
              {isAdmin && <span class="online-admin-tag lg:hidden">ADMIN</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
