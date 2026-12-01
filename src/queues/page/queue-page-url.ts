import type { QueueModel } from '../../database/models/queue.model'

export function queuePageUrl(slug: string) {
  return `/q/${slug}`
}

queuePageUrl.parse = (url: string | undefined): string | undefined =>
  /^\/q\/([^/?#]+)$/.exec(url ?? '')?.[1]

// the enabled queue whose page is at the given path, if any
queuePageUrl.queue = async (url: string | undefined): Promise<QueueModel | undefined> => {
  const slug = queuePageUrl.parse(url)
  if (!slug) {
    return undefined
  }
  // loaded lazily, so building and parsing page urls doesn't need a database
  const { collections } = await import('../../database/collections')
  return (await collections.queues.findOne({ slug, enabled: true })) ?? undefined
}
