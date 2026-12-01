import { once } from 'es-toolkit'
import { collections } from '../../database/collections'
import type { QueueModel } from '../../database/models/queue.model'
import type { QueueSlotModel } from '../../database/models/queue-slot.model'
import type { SteamId64 } from '../../shared/types/steam-id-64'
import { configuration } from '../../configuration'
import { QueueSlot } from '../auto/views/html/queue-slot'
import { CurrentPlayerCount } from '../views/html/current-player-count'
import { TeamPlayerCount } from '../auto/views/html/team-player-count'
import { teamSlots } from '../auto/views/html/team-slots'
import { SetTitle } from '../views/html/set-title'
import { IsInQueue } from '../views/html/is-in-queue'
import { MapVoteSelection } from '../auto/views/html/map-vote-selection'
import { QueueSwitcher } from '../views/html/queue-switcher'
import { MapResult, MapVote } from '../auto/views/html/map-vote'
import { PreReadyUpButton } from '../../pre-ready/views/html/pre-ready-up-button'
import { captainQueueParts } from '../captain/captain-queue-parts'
import type { Fragment } from './send-to-pages'

export interface QueueParts {
  slots?: QueueSlotModel[] | 'all' | 'taken'
  // players whose slots show a changed friendship
  friends?: SteamId64[]
  counts?: boolean
  // whether the viewer is in this queue, and what they voted for
  membership?: boolean
  // whether the viewer is in this queue, alone
  isInQueue?: boolean
  // the toolbar's pre-ready button, which every queue's toolbar holds
  preReady?: boolean
  mapVote?: boolean
  mapResults?: Record<string, number>
  // captain queues: the sign-up pool and its counters
  captainPool?: boolean
  // captain queues: the draft's frame, and the draft's parts
  captainStage?: boolean
  captainDraft?: boolean
}

// What belongs to one queue on its page; the rest of the page is shared by every queue.
export async function queueParts(queue: QueueModel, parts: QueueParts): Promise<Fragment[]> {
  if (queue.launchMode === 'captain') {
    return captainQueueParts(queue, parts)
  }

  const fragments: Fragment[] = []

  const slots = await pickSlots(queue, parts)
  if (slots.length > 0) {
    const defaultSkill = (await configuration.get('games.default_player_skill'))[queue.gamemode]
    fragments.push(
      ...slots.map((slot): Fragment => ({
        key: `queue-slot-${slot.id}`,
        render: async ({ actor }) => QueueSlot({ queue, slot, actor: await actor(), defaultSkill }),
      })),
    )
  }

  // the pre-ready button is part of the queue's own toolbar, so each launch mode renders it there
  if (parts.preReady) {
    fragments.push({
      key: 'pre-ready-up-button',
      render: ({ steamId }) => (steamId ? PreReadyUpButton({ actor: steamId }) : undefined),
    })
  }

  if (parts.counts) {
    const all = await collections.queueSlots.find({ queue: queue._id }).toArray()
    const counts = teamSlots(queue.gamemode, all).map((team, teamIndex): Fragment => ({
      key: `queue-team-player-count-${teamIndex}`,
      render: () => TeamPlayerCount({ teamIndex, slots: team }),
    }))
    fragments.push(
      ...counts,
      {
        key: 'queue-current-player-count',
        render: once(() => CurrentPlayerCount({ queue: queue._id })),
      },
      { key: 'set-title', render: once(() => SetTitle({ queue })) },
    )
  }

  if (parts.membership || parts.isInQueue) {
    fragments.push({
      key: 'is-in-queue',
      render: ({ steamId }) => IsInQueue({ queue: queue._id, actor: steamId }),
    })
  }

  if (parts.membership) {
    fragments.push(
      {
        key: 'map-vote-selection',
        render: ({ steamId }) => MapVoteSelection({ queue: queue._id, actor: steamId }),
      },
      {
        key: 'queue-switcher',
        render: ({ steamId }) => QueueSwitcher({ active: queue, actor: steamId }),
      },
    )
  }

  if (parts.mapVote) {
    fragments.push({
      key: 'map-vote',
      render: ({ steamId }) => MapVote({ queue: queue._id, actor: steamId }),
    })
  }

  const { mapResults } = parts
  if (mapResults) {
    const options = await collections.queueMapOptions.find({ queue: queue._id }).toArray()
    fragments.push(
      ...options.map((option): Fragment => ({
        key: `map-result-${option.name}`,
        render: () => MapResult({ results: mapResults, map: option.name }),
      })),
    )
  }

  return fragments
}

async function pickSlots(queue: QueueModel, parts: QueueParts): Promise<QueueSlotModel[]> {
  const picked: QueueSlotModel[] = []
  if (Array.isArray(parts.slots)) {
    picked.push(...parts.slots)
  } else if (parts.slots) {
    picked.push(
      ...(await collections.queueSlots
        .find({ queue: queue._id, ...(parts.slots === 'taken' ? { player: { $ne: null } } : {}) })
        .toArray()),
    )
  }

  if (parts.friends?.length) {
    picked.push(
      ...(await collections.queueSlots
        .find({ queue: queue._id, 'player.steamId': { $in: parts.friends } })
        .toArray()),
    )
  }
  return picked
}
