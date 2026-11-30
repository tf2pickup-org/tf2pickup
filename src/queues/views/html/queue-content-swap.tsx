import type { QueueModel } from '../../../database/models/queue.model'
import { environment } from '../../../environment'
import { playerCounts } from '../../player-counts'
import { QueueContent } from './queue-content'

// What a queue tab swaps in: the queue's content and its title.
export async function QueueContentSwap(props: { queue: QueueModel }) {
  const { current, required } = await playerCounts(props.queue)
  return (
    <>
      <QueueContent queue={props.queue} />
      <title safe>{`[${current}/${required}] ${environment.WEBSITE_NAME}`}</title>
    </>
  )
}
