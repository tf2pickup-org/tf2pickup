import { omit } from 'es-toolkit'
import type { GameNumber } from '../database/models/game.model'
import type {
  ClassCount,
  PlayerModel,
  PlayerRecords,
  PlayerStats,
} from '../database/models/player.model'
import { mergePlayerRecords } from '../players/merge-player-records'
import { Gamemode } from '../shared/types/gamemode'
import { Tf2ClassName } from '../shared/types/tf2-class-name'

function byAt<T extends { at: Date }>(a: T, b: T) {
  return a.at.getTime() - b.at.getTime()
}

function sumGamesByClass(
  a: PlayerStats['gamesByClass'],
  b: PlayerStats['gamesByClass'],
): PlayerStats['gamesByClass'] {
  const sum: PlayerStats['gamesByClass'] = { ...a }
  for (const gamemode of Object.values(Gamemode)) {
    const counts = b[gamemode]
    if (!counts) {
      continue
    }
    const merged: ClassCount = { ...sum[gamemode] }
    for (const gameClass of Object.values(Tf2ClassName)) {
      const count = counts[gameClass]
      if (count !== undefined) {
        merged[gameClass] = (merged[gameClass] ?? 0) + count
      }
    }
    sum[gamemode] = merged
  }
  return sum
}

// Game numbers in the incoming player's history point at the incoming instance's games.
function renumberHistory(player: PlayerModel, numberMap: Map<number, GameNumber>): PlayerModel {
  const renumber = (number: GameNumber) => numberMap.get(number) ?? number
  return {
    ...player,
    ...(player.stats.records && {
      stats: {
        ...player.stats,
        records: Object.fromEntries(
          Object.entries(player.stats.records).map(([gamemode, records]) => [
            gamemode,
            renumberRecords(records, renumber),
          ]),
        ),
      },
    }),
    ...(player.skillHistory && {
      skillHistory: player.skillHistory.map(entry =>
        entry.lastGame === undefined ? entry : { ...entry, lastGame: renumber(entry.lastGame) },
      ),
    }),
    ...(player.eloHistory && {
      eloHistory: player.eloHistory.map(entry => ({ ...entry, game: renumber(entry.game) })),
    }),
  }
}

const recordKeys = ['kills', 'dpm', 'damage', 'deaths', 'healing', 'hpm', 'ubers'] as const

// Every best points at the game that set it, and the incoming instance's game numbers change.
function renumberRecords(
  records: PlayerRecords,
  renumber: (number: GameNumber) => GameNumber,
): PlayerRecords {
  const renumbered: PlayerRecords = {}

  for (const key of recordKeys) {
    const value = records[key]
    if (value) {
      renumbered[key] = { ...value, gameNumber: renumber(value.gameNumber) }
    }
  }

  const kd = records.kd
  if (kd) {
    renumbered.kd = { ...kd, gameNumber: renumber(kd.gameNumber) }
  }

  return renumbered
}

function sumActivity(
  a: PlayerStats['activity'],
  b: PlayerStats['activity'],
): NonNullable<PlayerStats['activity']> {
  const sum = { ...a }
  for (const [day, count] of Object.entries(b ?? {})) {
    sum[day] = (sum[day] ?? 0) + count
  }
  return sum
}

// Bests from both instances, per gamemode; on a tie the primary's game is the one kept.
function mergeRecordsByGamemode(
  a: PlayerStats['records'],
  b: PlayerStats['records'],
): NonNullable<PlayerStats['records']> {
  const merged: PlayerStats['records'] = {}
  for (const gamemode of Object.values(Gamemode)) {
    const records = mergePlayerRecords(a?.[gamemode], b?.[gamemode], 'primary')
    if (Object.keys(records).length > 0) {
      merged[gamemode] = records
    }
  }
  return merged
}

// Identity, profile and roles stay the primary's: a merge never grants authority someone only
// had on the other instance. Game counts add up; per-gamemode skill and elo are the primary's
// where both instances have them; bans and history from both are kept.
function mergePlayer(primary: PlayerModel, incoming: PlayerModel): PlayerModel {
  const mumbleCertificate = primary.mumbleCertificate ?? incoming.mumbleCertificate
  // the cooldown level is the highest of the two, so the decay clock of whichever instance
  // reached it is the one that has to be kept
  const cooldownSource =
    primary.cooldownLevel > incoming.cooldownLevel
      ? primary
      : incoming.cooldownLevel > primary.cooldownLevel
        ? incoming
        : primary.cooldownLevelUpdatedAt &&
            primary.cooldownLevelUpdatedAt > (incoming.cooldownLevelUpdatedAt ?? new Date(0))
          ? primary
          : incoming
  return {
    ...primary,
    ...(mumbleCertificate && { mumbleCertificate }),
    joinedAt: primary.joinedAt < incoming.joinedAt ? primary.joinedAt : incoming.joinedAt,
    cooldownLevel: Math.max(primary.cooldownLevel, incoming.cooldownLevel),
    ...(cooldownSource.cooldownLevelUpdatedAt && {
      cooldownLevelUpdatedAt: cooldownSource.cooldownLevelUpdatedAt,
    }),
    hasAcceptedRules: primary.hasAcceptedRules || incoming.hasAcceptedRules,
    ...((primary.verified === true || incoming.verified === true) && { verified: true }),
    ...((primary.skill ?? incoming.skill) && { skill: { ...incoming.skill, ...primary.skill } }),
    ...((primary.elo ?? incoming.elo) && { elo: { ...incoming.elo, ...primary.elo } }),
    ...((primary.captainModeElo ?? incoming.captainModeElo) && {
      captainModeElo: { ...incoming.captainModeElo, ...primary.captainModeElo },
    }),
    skillHistory: [...(primary.skillHistory ?? []), ...(incoming.skillHistory ?? [])].sort(byAt),
    eloHistory: [...(primary.eloHistory ?? []), ...(incoming.eloHistory ?? [])].sort(byAt),
    bans: [...(primary.bans ?? []), ...(incoming.bans ?? [])],
    chatMutes: [...(primary.chatMutes ?? []), ...(incoming.chatMutes ?? [])],
    stats: {
      totalGames: primary.stats.totalGames + incoming.stats.totalGames,
      gamesByClass: sumGamesByClass(primary.stats.gamesByClass, incoming.stats.gamesByClass),
      ...((primary.stats.records ?? incoming.stats.records)
        ? { records: mergeRecordsByGamemode(primary.stats.records, incoming.stats.records) }
        : {}),
      ...((primary.stats.activity ?? incoming.stats.activity)
        ? { activity: sumActivity(primary.stats.activity, incoming.stats.activity) }
        : {}),
    },
  }
}

// The players to write to the primary: those on both instances, merged, and those only on the
// incoming one, without their roles. No game is in progress on either instance, so an incoming
// activeGame only waits for its games.freePlayer task, which stays behind on the incoming one.
export function mergePlayers(
  primary: PlayerModel[],
  incoming: PlayerModel[],
  numberMap: Map<number, GameNumber>,
): PlayerModel[] {
  const byId = new Map(primary.map(player => [player.steamId, player]))
  const certificateOwners = new Map(
    primary.flatMap(player =>
      player.mumbleCertificate ? [[player.mumbleCertificate.hash, player.steamId]] : [],
    ),
  )
  return incoming.map(player => {
    const renumbered = renumberHistory(player, numberMap)
    const existing = byId.get(player.steamId)
    const merged = existing
      ? mergePlayer(existing, renumbered)
      : { ...omit(renumbered, ['activeGame']), roles: [] }
    // a certificate links to one account only, and the primary's links win
    const owner = merged.mumbleCertificate && certificateOwners.get(merged.mumbleCertificate.hash)
    return owner && owner !== merged.steamId ? omit(merged, ['mumbleCertificate']) : merged
  })
}
