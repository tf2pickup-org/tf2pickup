import { anyRequiresVerification } from './any-requires-verification'
import { bySlug } from './by-slug'
import { bySlugOrDefault } from './by-slug-or-default'
import { create } from './create'
import { disable } from './disable'
import { enable } from './enable'
import { gamemodesInUse } from './gamemodes-in-use'
import { get } from './get'
import { getDefault } from './get-default'
import { kick } from './kick'
import { list } from './list'
import { listEnabled } from './list-enabled'
import { membership } from './membership'
import { playerCounts } from './player-counts'
import { playersToRemove } from './players-to-remove'
import { presetChanges } from './preset-changes'
import { presetOf } from './preset-of'
import { queuePageUrl } from './page/queue-page-url'
import { remove } from './remove'
import { reorder } from './reorder'
import { removePlayer } from './remove-player'
import { resetToPreset } from './reset-to-preset'
import { resolveWhitelistId } from './resolve-whitelist-id'
import { update } from './update'

export const queues = {
  anyRequiresVerification,
  bySlug,
  bySlugOrDefault,
  create,
  disable,
  enable,
  gamemodesInUse,
  get,
  getDefault,
  kick,
  list,
  listEnabled,
  membership,
  playerCounts,
  playersToRemove,
  presetChanges,
  presetOf,
  queuePageUrl,
  remove,
  reorder,
  removePlayer,
  resetToPreset,
  resolveWhitelistId,
  update,
} as const
