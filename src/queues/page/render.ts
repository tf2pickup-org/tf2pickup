import { QueueState } from '../../database/models/queue-state.model'
import type { Gateway } from '../../websocket/gateway'
import type { AppWebSocket } from '../../websocket/types'
import { getState } from '../get-state'
import { membership } from '../membership'
import { ReadyUpDialog } from '../views/html/ready-up-dialog'
import { queuePageUrl } from './queue-page-url'
import { queueParts } from './queue-parts'
import { sendToPages } from './send-to-pages'
import { sharedParts } from './shared-parts'

// Brings a client that just opened a queue page up to date. Switching from another queue's page
// keeps the shared part of the page. Parts are keyed like updates', so an update sent while this
// renders is not overwritten by this older render.
export async function render(gateway: Gateway, socket: AppWebSocket, previousUrl?: string) {
  const client = gateway.to({ socket })
  const queue = await queuePageUrl.queue(socket.currentUrl)
  if (!queue) {
    return
  }

  // a preloaded queue page may be stale on who is in the queue and what they voted for
  const fragments = await queueParts(queue, {
    slots: 'all',
    counts: true,
    preReady: true,
    membership: true,
  })
  if (!(await queuePageUrl.queue(previousUrl))) {
    fragments.push(
      ...sharedParts({
        substitutionRequests: true,
        onlinePlayers: true,
        streams: true,
        chat: 'all',
        runningGame: true,
        banAlerts: true,
      }),
    )
  }
  fragments.push({
    key: 'ready-up-dialog',
    render: async ({ steamId }) => {
      if (!steamId || (await getState(queue._id)) !== QueueState.ready) {
        return undefined
      }
      const member = await membership(steamId)
      return member?.queue.equals(queue._id) && !member.ready
        ? await ReadyUpDialog.show(steamId, queue._id)
        : undefined
    },
  })
  sendToPages(client, fragments)
}
