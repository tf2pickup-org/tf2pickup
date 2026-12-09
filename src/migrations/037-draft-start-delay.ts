import { secondsToMilliseconds } from 'date-fns'
import { collections } from '../database/collections'

export async function up() {
  await collections.queues.updateMany(
    { draftStartDelay: { $exists: false } },
    { $set: { draftStartDelay: secondsToMilliseconds(10) } },
  )
}
