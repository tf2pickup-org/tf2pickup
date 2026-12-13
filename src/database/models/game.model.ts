import type { SteamId64 } from '../../shared/types/steam-id-64'
import type { GameSlotModel } from './game-slot.model'
import type { GameCreated, GameEventModel } from './game-event.model'
import type { Tf2Team } from '../../shared/types/tf2-team'
import type { Gamemode } from '../../shared/types/gamemode'
import type { QueueId } from './queue.model'

declare const _gameNumber: unique symbol
export type GameNumber = number & { [_gameNumber]: never }

export enum GameState {
  // the game has been created and is awaiting to be assigned a gameserver
  created = 'created',

  // the game has been assigned a gameserver and it is being configured
  configuring = 'configuring',

  // the gameserver is fully configured and is waiting for the match to start
  launching = 'launching',

  // the match is in progress
  started = 'started',

  // the match has ended
  ended = 'ended',

  // the match has been interrupted by an admin (or another factor)
  interrupted = 'interrupted',
}

export enum GameServerProvider {
  static = 'static',
  servemeTf = 'serveme.tf',
  // https://github.com/sonikro/TF2-QuickServer
  tf2QuickServer = 'tf2quickserver',
}

export interface GameServer {
  id: string
  provider: GameServerProvider
  name: string
  address: string
  port: string

  // if logSecret is undefined, a random one will be assigned automatically
  logSecret?: string

  // set while a tf2QuickServer is still booting (holds the API task ID)
  pendingTaskId?: string

  // SourceTV address/port override (used when STV is on a different host than the game server)
  stvAddress?: string
  stvPort?: number | string

  rcon: {
    address: string
    port: string
    password: string
  }
}

export interface GameModel {
  number: GameNumber
  gamemode: Gamemode
  // the queue the game was launched from; for reference only
  queue?: QueueId
  // absent means the game came from an auto queue
  launchMode?: 'captain'
  captains?: { red: SteamId64; blu: SteamId64 }
  // correlates a replayed launch with the game it already created; absent on pre-5.0 games
  launchToken?: string
  map: string
  // resolved when the game is launched, so the game server is configured the same way for the
  // whole game
  execConfig?: string
  whitelistId?: string
  state: GameState

  slots: GameSlotModel[]
  events: [GameCreated, ...GameEventModel[]]
  gameServer?: GameServer

  logsUrl?: string
  demoUrl?: string
  score?: Record<Tf2Team, number>

  logSecret?: string
  connectString?: string
  stvConnectString?: string
  sdrConnectString?: string
  sdrStvConnectString?: string
}
