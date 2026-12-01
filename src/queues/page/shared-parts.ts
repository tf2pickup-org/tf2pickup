import { once } from 'es-toolkit'
import type { WithId } from 'mongodb'
import type { ChatMessageModel } from '../../database/models/chat-message.model'
import { OnlinePlayerList } from '../views/html/online-player-list'
import { OnlinePlayerCount } from '../views/html/online-player-count'
import { StreamList } from '../views/html/stream-list'
import { SubstitutionRequests } from '../views/html/substitution-requests'
import { ChatMessages } from '../views/html/chat'
import { BanAlerts } from '../views/html/ban-alerts'
import { RunningGameSnackbar } from '../views/html/running-game-snackbar'
import type { Fragment } from './send-to-pages'

export interface SharedParts {
  onlinePlayers?: boolean
  streams?: boolean
  substitutionRequests?: boolean
  chat?: 'all' | { append: WithId<ChatMessageModel> } | { remove: string }
  banAlerts?: boolean
  runningGame?: boolean
}

// What every queue page shows, whichever queue it is for.
export function sharedParts(parts: SharedParts): Fragment[] {
  const fragments: Fragment[] = []
  // rendered once, by the first recipient that needs it
  const shared = (key: string, html: () => JSX.Element): Fragment => ({ key, render: once(html) })

  if (parts.substitutionRequests) {
    fragments.push(shared('substitution-requests', () => SubstitutionRequests()))
  }

  if (parts.onlinePlayers) {
    fragments.push(
      shared('online-player-count', () => OnlinePlayerCount.updates()),
      shared('online-player-list', () => OnlinePlayerList()),
    )
  }

  if (parts.streams) {
    fragments.push(shared('stream-list', () => StreamList()))
  }

  const { chat } = parts
  if (chat) {
    // the chat is shown to signed-in players only
    const html = once(() =>
      chat === 'all'
        ? ChatMessages()
        : 'append' in chat
          ? ChatMessages.append({ message: chat.append })
          : ChatMessages.remove(chat.remove),
    )
    const render: Fragment['render'] = ({ steamId }) => steamId !== undefined && html()
    // appended and removed messages never supersede one another
    fragments.push(chat === 'all' ? { key: 'chat-messages', render } : { render })
  }

  if (parts.runningGame) {
    fragments.push({
      key: 'running-game-snackbar',
      render: async ({ steamId, actor }) =>
        steamId ? RunningGameSnackbar({ gameNumber: (await actor())?.activeGame }) : undefined,
    })
  }

  if (parts.banAlerts) {
    fragments.push({
      key: 'ban-alerts',
      render: ({ steamId }) => (steamId ? BanAlerts({ actor: steamId }) : undefined),
    })
  }

  return fragments
}
