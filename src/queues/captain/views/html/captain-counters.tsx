import { formatSecondsCountdown } from '../../../../shared/format-seconds-countdown'
import { QueueState } from '../../../../database/models/queue-state.model'
import { captainRoles } from '../../captain-roles'
import type { PoolView } from '../../types/pool-view'
import type { QueueModel } from '../../../../database/models/queue.model'

export function CaptainCounters(props: { queue: Pick<QueueModel, 'gamemode'>; view: PoolView }) {
  const { readiness, state, readyPhase } = props.view
  const countdown = state === QueueState.ready ? readyPhase?.draftCountdown : undefined
  const remaining = countdown ? Math.max(0, countdown.deadline.getTime() - Date.now()) : 0
  const roleCount = captainRoles(props.queue.gamemode).length
  const nextGame = state === QueueState.drafting || state === QueueState.banningMaps

  return (
    <h1 id="captain-counters" class="queue-player-count flex flex-wrap gap-x-4 gap-y-1">
      {nextGame && <span class="font-normal text-zinc-400">Next game:</span>}
      <span>
        Players {readiness.players}/{readiness.requiredPlayers}
      </span>
      <span>
        Roles {readiness.coveredRoles}/{roleCount}
      </span>
      <span>Captains {readiness.volunteers}/2</span>
      {countdown ? (
        <span class="text-crimson-600" role="status">
          Starting draft in{' '}
          <span class="tabular-nums" data-countdown={remaining} data-countdown-unit="seconds" safe>
            {formatSecondsCountdown(remaining)}
          </span>
          ...
        </span>
      ) : (
        <></>
      )}
    </h1>
  )
}
