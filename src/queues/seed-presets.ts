import { ObjectId } from 'mongodb'
import { collections } from '../database/collections'
import { createQueueSchema, type QueueId, type QueueModel } from '../database/models/queue.model'
import { logger } from '../logger'
import { queuePresets } from './presets'

// Adds every preset that has no queue yet, disabled, after the last queue. Existing queues are left
// as they are, so a preset added in a later release shows up without a migration.
export async function seedPresets() {
  const taken = new Set(
    (await collections.queues.find({}, { projection: { slug: 1 } }).toArray()).map(
      ({ slug }) => slug,
    ),
  )
  const missing = queuePresets.filter(({ slug }) => !taken.has(slug))
  if (missing.length === 0) {
    return
  }

  const last = await collections.queues.findOne({}, { sort: { position: -1 } })
  const first = (last?.position ?? -1) + 1
  const seeded: QueueModel[] = missing.map(({ maps, ...preset }, i) => ({
    ...createQueueSchema.parse(preset),
    _id: new ObjectId() as QueueId,
    position: first + i,
    enabled: false,
    maps,
  }))
  await collections.queues.insertMany(seeded)
  logger.info(`seeded preset queues: ${seeded.map(({ slug }) => slug).join(', ')}`)
}
