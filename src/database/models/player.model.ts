import type { Bot } from '../../shared/types/bot'
import type { Gamemode } from '../../shared/types/gamemode'
import type { SteamId64 } from '../../shared/types/steam-id-64'
import { Tf2ClassName } from '../../shared/types/tf2-class-name'
import type { GameNumber } from './game.model'

export interface PlayerAvatar {
  small: string
  medium: string
  large: string
}

export enum PlayerRole {
  superUser = 'super user',
  admin = 'admin',
}

export interface PlayerPreferences {
  soundVolume?: number
}

export interface PlayerBan {
  actor: SteamId64 | Bot
  start: Date
  end: Date
  reason: string
  anonymous?: boolean
  source?: 'etf2l'
  revokedLocally?: boolean
}

export interface TwitchTvProfile {
  userId: string
  login: string
  displayName: string
  profileImageUrl: string
}

export interface Etf2lProfile {
  id: number
  name: string
  country: string
}

// Per-class counts/values within a single gamemode.
export type ClassCount = Partial<Record<Tf2ClassName, number>>

// A player's best single-game result, pointing at the game it was set in.
// K/D is infinite when the player died zero times; kills then break the tie.
export interface PlayerRecord {
  value: number
  gameNumber: GameNumber
}

export interface PlayerKdRecord extends PlayerRecord {
  kills: number
  deaths: number
}

// Best single-game results in one gamemode, taken from parsed logs.tf logs. They are merged in
// as every log arrives so that the profile stats tab doesn't have to re-read the player's whole
// log history on every view.
export interface PlayerRecords {
  kills?: PlayerRecord
  dpm?: PlayerRecord
  damage?: PlayerRecord
  kd?: PlayerKdRecord
  deaths?: PlayerRecord
  healing?: PlayerRecord
  hpm?: PlayerRecord
  ubers?: PlayerRecord
}

export interface PlayerStats {
  totalGames: number
  gamesByClass: Partial<Record<Gamemode, ClassCount>>
  records?: Partial<Record<Gamemode, PlayerRecords>>
  // Games launched per calendar day (yyyy-MM-dd in the instance's timezone), driving the
  // activity heatmap on the profile. One entry per day the player played, so it stays small.
  activity?: Record<string, number>
}

// A single gamemode's class→skill map.
export type PlayerSkill = Partial<Record<Tf2ClassName, number>>

export type PlayerElo = Partial<Record<Tf2ClassName, number>>

export enum MumbleVerificationMethod {
  ipMatch = 'ip match',
  code = 'code',
}

export interface PlayerMumbleCertificate {
  hash: string
  boundAt: Date
  method: MumbleVerificationMethod
  // set once an admin is registered on Mumble; user IDs belong to one server
  registration?: { server: string; userId: number }
}

// The full per-gamemode storage shape on the player document.
export type PlayerSkillByGamemode = Partial<Record<Gamemode, PlayerSkill>>

export type PlayerEloByGamemode = Partial<Record<Gamemode, PlayerElo>>

export interface PlayerModel {
  name: string
  steamId: SteamId64
  joinedAt: Date
  avatar: PlayerAvatar
  avatarLastSyncedAt?: Date
  roles: PlayerRole[]
  hasAcceptedRules: boolean
  etf2lProfile?: Etf2lProfile
  etf2lProfileLastSyncedAt?: Date
  cooldownLevel: number
  // when the cooldown level last changed; the point the decay back down to zero is measured from
  cooldownLevelUpdatedAt?: Date
  activeGame?: GameNumber
  skill?: PlayerSkillByGamemode
  skillHistory?: {
    at: Date
    gamemode: Gamemode
    skill: PlayerSkill
    actor: SteamId64
    lastGame?: GameNumber | undefined
    // Snapshot of stats.gamesByClass at the time of the skill change.
    // Used by skill suggestion cooldown: compare against current counts to know
    // how many games have been played since the last edit, without an extra query.
    gamesByClass?: Partial<Record<Tf2ClassName, number>>
  }[]
  nameHistory?: {
    name: string
    changedAt: Date
  }[]
  preReadyUntil?: Date
  mumbleCertificate?: PlayerMumbleCertificate
  preferences: PlayerPreferences
  bans?: PlayerBan[]
  chatMutes?: PlayerBan[]
  verified?: boolean
  twitchTvProfile?: TwitchTvProfile
  stats: PlayerStats
  elo?: PlayerEloByGamemode
  captainModeElo?: Partial<
    Record<Gamemode, { classes: PlayerElo; overall?: number; captain?: number }>
  >
  eloHistory?: {
    at: Date
    gamemode: Gamemode
    elo: PlayerElo
    launchMode?: 'captain'
    overall?: number
    captain?: number
    game: GameNumber
  }[]
}
