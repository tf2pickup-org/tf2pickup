import EventEmitter from 'events'
import type { SteamId64 } from './shared/types/steam-id-64'
import type { UserMetadata } from './shared/types/user-metadata'
import { logger } from './logger'
import type { QueueSlotModel } from './database/models/queue-slot.model'
import { QueueState } from './database/models/queue-state.model'
import type { GameModel, GameNumber } from './database/models/game.model'
import type { PlayerBan, PlayerModel } from './database/models/player.model'
import type { MapPoolEntry } from './database/models/map-pool-entry.model'
import type { StaticGameServerModel } from './database/models/static-game-server.model'
import type { LogMessage } from './log-receiver/parse-log-message'
import type { StreamModel } from './database/models/stream.model'
import type { Bot } from './shared/types/bot'
import type { PlayerConnectionStatus } from './database/models/game-slot.model'
import type { Configuration } from './database/models/configuration-entry.model'
import type { MumbleClientStatus } from './mumble/status'
import type { ChatMessageModel } from './database/models/chat-message.model'
import type { GameSlotId } from './shared/types/game-slot-id'
import type { WithId } from 'mongodb'
import type { User } from '@tf2pickup-org/mumble-client'
import type { QueueId } from './database/models/queue.model'
import type { LaunchSnapshot } from './queues/types/launch-snapshot'

export interface Events {
  'chat:messageDeleted': {
    messageId: string
  }

  'chat:messageSent': {
    message: WithId<ChatMessageModel>
  }

  'configuration:updated': {
    key: keyof Configuration
  }

  'game:created': {
    game: GameModel
  }
  'game:updated': {
    before: GameModel
    after: GameModel
  }
  'game:gameServerAssigned': {
    game: GameModel
  }
  'game:gameServerInitialized': {
    game: GameModel
  }
  'game:gameServerConfigureFailed': {
    game: GameModel
    error: unknown
  }
  'game:substituteRequested': {
    game: GameModel
    replacee: SteamId64
    slotId: GameSlotId
    actor: SteamId64 | Bot
    reason?: string
  }
  'game:playerReplaced': {
    game: GameModel
    replacee: SteamId64
    replacement: SteamId64
    slotId: GameSlotId
  }
  'game:playerConnectionStatusUpdated': {
    game: GameModel
    player: SteamId64
    playerConnectionStatus: PlayerConnectionStatus
  }
  'game:ended': {
    game: GameModel
  }
  // a mid-game match restart was detected and the game's score was reset
  'game:restarted': {
    game: GameModel
  }

  'gamelog:message': {
    message: LogMessage
  }

  'match/player:connected': {
    gameNumber: GameNumber
    steamId: SteamId64
    ipAddress: string
  }
  'match/player:said': {
    gameNumber: GameNumber
    steamId: SteamId64
    message: string
  }

  'mumble/connectionStatusChanged': {
    status: MumbleClientStatus
  }
  'mumble/error': {
    error: unknown
  }
  'mumble/textMessage': {
    sender: User | undefined
    message: string
    isPrivate: boolean
  }
  'mumble/userJoined': {
    user: User
  }
  'mumble/userMoved': {
    user: User
  }
  'mumble/certificateConflict': {
    player: SteamId64
    owner: SteamId64
  }

  'player:connected': {
    steamId: SteamId64
    metadata: UserMetadata
  }
  'player:disconnected': {
    steamId: SteamId64
  }
  'player:created': {
    steamId: SteamId64
  }
  'player:updated': {
    before: Omit<PlayerModel, 'eloHistory' | 'skillHistory' | 'nameHistory'>
    after: Omit<PlayerModel, 'eloHistory' | 'skillHistory' | 'nameHistory'>
    adminId?: SteamId64 | undefined
  }
  'player/activeGame:updated': {
    steamId: SteamId64
    activeGame: GameNumber | undefined
  }
  'player/preReady:updated': {
    steamId: SteamId64
    preReadyUntil: Date | undefined
  }
  'player/ban:added': {
    player: SteamId64
    ban: PlayerBan
  }
  'player/ban:revoked': {
    player: SteamId64
    ban: PlayerBan
    admin: SteamId64 | Bot
  }
  'player/chatMute:added': {
    player: SteamId64
    chatMute: PlayerBan
  }
  'player/chatMute:revoked': {
    player: SteamId64
    chatMute: PlayerBan
    admin: SteamId64
  }

  'queue:launching': Extract<LaunchSnapshot, { friends: unknown }>
  'queue/captain:launching': Extract<LaunchSnapshot, { captains: unknown }>
  // emitted for a launched game whether it was just inserted or already existed, so the queue
  // engine finishes a launch replayed after a crash; global game-created effects are not replayed
  'queue/game:created': { game: GameModel }
  'queue/captainDraft:failed': { queue: QueueId; message: string }
  'queue:playerKicked': {
    player: SteamId64
  }
  'queue:updated': {
    queue: QueueId
  }
  'queue:cleared': {
    queue: QueueId
    admin: SteamId64
    playerCount: number
  }
  'queue/mapPool:reset': {
    queue: QueueId
    maps: MapPoolEntry[]
  }
  'queue/slots:updated': {
    queue: QueueId
    slots: QueueSlotModel[]
  }
  'queue/captainPool:updated': {
    queue: QueueId
  }
  'queue/captainPool:left': {
    queue: QueueId
    player: SteamId64
  }
  'queue/captainDraft:starting': {
    queue: QueueId
  }
  'queue/captainDraft:updated': {
    queue: QueueId
  }
  'queue/captainDraft:cancelled': {
    queue: QueueId
    captain: SteamId64
    name: string
  }
  'queue/captainDraft:turn': {
    phase?: 'pick' | 'ban'
    queue: QueueId
    captain: SteamId64
    picks: number[]
    deadline: Date
  }
  'queue/state:updated': {
    queue: QueueId
    state: QueueState
  }
  'queue/mapOptions:reset': {
    queue: QueueId
    mapOptions: string[]
  }
  'queue/mapVoteResults:updated': {
    queue: QueueId
    results: Record<string, number>
  }
  'queue/friendship:created': {
    queue: QueueId
    source: SteamId64
    target: SteamId64
  }
  'queue/friendship:updated': {
    queue: QueueId
    source: SteamId64
    target: {
      before: SteamId64
      after: SteamId64
    }
  }
  'queue/friendship:removed': {
    queue: QueueId
    source: SteamId64
    target: SteamId64
  }

  'staticGameServer:added': {
    gameServer: StaticGameServerModel
  }
  'staticGameServer:updated': {
    before: StaticGameServerModel
    after: StaticGameServerModel
  }

  'twitch.tv/streams:updated': {
    streams: StreamModel[]
  }
}

class TypedEventEmitter extends EventEmitter {
  override emit<K extends keyof Events>(event: K, params: Events[K]): boolean {
    logger.trace({ params }, event as string)
    return super.emit(event, params)
  }

  override on<K extends keyof Events>(event: K, listener: (params: Events[K]) => void): this {
    return super.on(event, listener)
  }

  override off<K extends keyof Events>(event: K, listener: (params: Events[K]) => void): this {
    return super.off(event, listener)
  }
}

export const events = new TypedEventEmitter()
