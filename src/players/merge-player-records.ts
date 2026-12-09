import type { PlayerKdRecord, PlayerRecord, PlayerRecords } from '../database/models/player.model'

const plainRecords = ['kills', 'dpm', 'damage', 'deaths', 'healing', 'hpm', 'ubers'] as const

// What an equally good record resolves to. Logs can arrive out of order (a rate limited fetch is
// retried minutes later), so folding them in compares game numbers; a merge of two instances has
// unrelated game numbers and keeps the primary's record instead.
type Ties = 'earlierGame' | 'primary'

// Keeps the better value of every record in the two sets.
export function mergePlayerRecords(
  kept: PlayerRecords | undefined,
  incoming: PlayerRecords | undefined,
  ties: Ties,
): PlayerRecords {
  if (incoming === undefined) {
    return kept ?? {}
  }
  if (kept === undefined) {
    return incoming
  }

  const merged: PlayerRecords = { ...kept }

  for (const key of plainRecords) {
    const candidate = incoming[key]
    const current = merged[key]
    if (candidate && (current === undefined || isBetter(current, candidate, ties))) {
      merged[key] = candidate
    }
  }

  const kd = mergeKd(kept.kd, incoming.kd, ties)
  if (kd) {
    merged.kd = kd
  }

  return merged
}

function isBetter(current: PlayerRecord, candidate: PlayerRecord, ties: Ties): boolean {
  if (candidate.value !== current.value) {
    return candidate.value > current.value
  }
  return ties === 'earlierGame' && candidate.gameNumber < current.gameNumber
}

// An undying game has an infinite K/D, so among those the one with more kills is the better one.
function mergeKd(
  current: PlayerKdRecord | undefined,
  candidate: PlayerKdRecord | undefined,
  ties: Ties,
): PlayerKdRecord | undefined {
  if (candidate === undefined) {
    return current
  }
  if (current === undefined) {
    return candidate
  }

  if (candidate.value !== current.value) {
    return candidate.value > current.value ? candidate : current
  }

  const bothUndying = !Number.isFinite(candidate.value) && !Number.isFinite(current.value)
  if (bothUndying && candidate.kills !== current.kills) {
    return candidate.kills > current.kills ? candidate : current
  }

  return ties === 'earlierGame' && candidate.gameNumber < current.gameNumber ? candidate : current
}
