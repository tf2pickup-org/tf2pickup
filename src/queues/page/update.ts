import { once } from 'es-toolkit'
import type { QueueId } from '../../database/models/queue.model'
import type { SteamId64 } from '../../shared/types/steam-id-64'
import type { Gateway } from '../../websocket/gateway'
import { get } from '../get'
import { QueueSwitcher } from '../views/html/queue-switcher'
import { listEnabled } from '../list-enabled'
import { queuePageUrl } from './queue-page-url'
import { queueParts, type QueueParts } from './queue-parts'
import { sendToPages } from './send-to-pages'

// Pushes the given parts of a queue to the clients on its page.
export async function update(
  gateway: Gateway,
  queueId: QueueId,
  parts: QueueParts,
  options: { players?: SteamId64[] } = {},
) {
  const queue = await get(queueId)
  sendToPages(
    gateway.to({ url: queuePageUrl(queue.slug) }),
    await queueParts(queue, parts),
    options.players,
  )

  if (parts.counts) {
    // every queue page shows this queue's count in the switcher
    const urls = (await listEnabled()).map(({ slug }) => queuePageUrl(slug))
    sendToPages(
      gateway.to({ urls }),
      [
        {
          key: `queue-switcher-count-${queue.slug}`,
          render: once(() => QueueSwitcher.count({ queue })),
        },
      ],
      options.players,
    )
  }
}
