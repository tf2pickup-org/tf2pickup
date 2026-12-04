import type { PlayerKdRecord, PlayerRecords } from '../database/models/player.model'

const plainRecords = ['kills', 'dpm', 'damage', 'deaths', 'healing', 'hpm', 'ubers'] as const

// Keeps the better value of two record sets. A tie keeps the record from `kept`, which is the one
// already stored when a new log is folded in: logs arrive oldest first, so a tie stays with the
// earlier game.
export function mergePlayerRecords(
  kept: PlayerRecords | undefined,
  incoming: PlayerRecords | undefined,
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
    if (candidate && (merged[key]?.value ?? 0) < candidate.value) {
      merged[key] = candidate
    }
  }

  const kd = mergeKd(kept.kd, incoming.kd)
  if (kd) {
    merged.kd = kd
  }

  return merged
}

// An undying game has an infinite K/D, so among those the one with more kills is the better one.
function mergeKd(kept: PlayerKdRecord | undefined, incoming: PlayerKdRecord | undefined) {
  if (incoming === undefined) {
    return kept
  }
  if (kept === undefined) {
    return incoming
  }

  const beatsTie =
    !Number.isFinite(incoming.value) && !Number.isFinite(kept.value) && incoming.kills > kept.kills

  return incoming.value > kept.value || beatsTie ? incoming : kept
}
