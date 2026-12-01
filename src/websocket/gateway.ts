import type { FastifyInstance } from 'fastify'
import EventEmitter from 'node:events'
import { WebSocket } from 'ws'
import { z } from 'zod'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { assertIsError } from '../utils/assert-is-error'
import { logger } from '../logger'
import type { QueueSlotId } from '../queues/types/queue-slot-id'
import { meter } from '../otel'
import { ValueType } from '@opentelemetry/api'
import type { AppWebSocket } from './types'
import { pageTag } from './page-tag'

export interface ClientToServerEvents {
  connected: (ipAddress: string, userAgent?: string) => void
  ready: () => void
  navigated: (url: string, previousUrl: string) => void
  'queue:join': (slotId: QueueSlotId) => void
  'queue:leave': () => void
  'queue:votemap': (mapName: string) => void
  'queue:readyup': () => void
  'queue:markasfriend': (steamId: SteamId64 | null) => void
  'queue:togglerole': (role: string) => void
  'queue:togglevolunteer': () => void
  'queue:banmap': (map: string) => void
  'queue:pick': (player: SteamId64, role: string) => void
  'queue:canceldraft': () => void
  'queue:togglepreready': () => void
  'queue:audiostatus': (audioReady: boolean) => void
}

type GatewayEvents = ClientToServerEvents
type GatewayEventParams<T extends keyof GatewayEvents> = Parameters<GatewayEvents[T]>

const htmxHeaders = z.object({
  'HX-Request': z.string(),
  'HX-Trigger': z.string().nullable(),
  'HX-Trigger-Name': z.string().nullable(),
  'HX-Target': z.string().nullable(),
  'HX-Current-URL': z.string(),
})

const joinQueue = z.object({
  join: z.string().regex(/^\w+-\d$/),
  HEADERS: htmxHeaders,
})

const leaveQueue = z.object({
  leave: z.literal(''),
  HEADERS: htmxHeaders,
})

const readyUp = z.object({
  ready: z.literal(''),
  HEADERS: htmxHeaders,
})

const voteMap = z.object({
  votemap: z.string(),
  HEADERS: htmxHeaders,
})

const markAsFriend = z.object({
  markasfriend: z.union([z.string(), z.null()]),
  HEADERS: htmxHeaders,
})

const toggleRole = z.object({
  togglerole: z.string(),
  HEADERS: htmxHeaders,
})

const toggleVolunteer = z.object({
  togglevolunteer: z.literal(''),
  HEADERS: htmxHeaders,
})

const pick = z.object({
  pickplayer: z.string(),
  pickrole: z.string(),
  HEADERS: htmxHeaders,
})

const banMap = z.object({ banmap: z.string().min(1), HEADERS: htmxHeaders })
const cancelDraft = z.object({
  canceldraft: z.literal(''),
  HEADERS: htmxHeaders,
})

const preReadyToggle = z.object({
  prereadytoggle: z.string(),
  HEADERS: htmxHeaders,
})

const navigated = z.object({
  navigated: z.string(),
  page: z.number().int(),
  HEADERS: htmxHeaders.optional(),
})

const audioStatus = z.object({
  audioReady: z.boolean(),
  HEADERS: htmxHeaders.optional(),
})

const clientMessage = z.union([
  joinQueue,
  leaveQueue,
  readyUp,
  voteMap,
  markAsFriend,
  toggleRole,
  toggleVolunteer,
  pick,
  banMap,
  cancelDraft,
  preReadyToggle,
  navigated,
  audioStatus,
])

type MessageFn = (
  player: SteamId64 | undefined,
) => string | string[] | undefined | Promise<string | string[] | undefined>
interface Broadcaster {
  broadcast: (messageFn: MessageFn) => void
}

const outgoingWsMessages = meter.createCounter('tf2pickup.websocket.outgoing_message.count', {
  description: 'Messages sent via websockets',
  unit: '1',
})

const broadcastRecipients = meter.createHistogram('tf2pickup.websocket.broadcast.recipients', {
  description: 'Number of clients receiving each broadcast call',
  unit: '{clients}',
  valueType: ValueType.INT,
})

async function sendSafe(client: AppWebSocket, msg: string) {
  return new Promise<void>((resolve, reject) => {
    if (client.readyState !== WebSocket.OPEN) {
      resolve()
      return
    }

    client.send(msg, err => {
      if (err) {
        if ('code' in err && err.code === 'EPIPE') {
          client.terminate()
          resolve()
          return
        }

        reject(err)
      } else {
        outgoingWsMessages.add(1, { steamId: client.player?.steamId })
        resolve()
      }
    })
  })
}

const latestSends = new WeakMap<AppWebSocket, Map<string, symbol>>()

// A keyed message is dropped if a newer message with the same key was sent to the client while it
// was rendering, so a slow render of stale state can't overwrite a newer one on the page.
async function send(client: AppWebSocket, message: MessageFn, tag = '', key?: string) {
  const token = Symbol()
  if (key) {
    const sends = latestSends.get(client) ?? new Map<string, symbol>()
    sends.set(key, token)
    latestSends.set(client, sends)
  }

  try {
    const m = await message(client.player?.steamId)
    if (!m || (key && latestSends.get(client)?.get(key) !== token)) {
      return
    }

    if (Array.isArray(m)) {
      for (const msg of m) {
        await sendSafe(client, tag + msg)
      }
    } else {
      await sendSafe(client, tag + m)
    }
  } catch (error) {
    assertIsError(error)
    logger.error(error)
  }
}

interface Filters {
  authenticated?: boolean
  players?: Set<SteamId64>
  urls?: Set<string>
  // one client, for as long as it stays on the page it was on when addressed
  socket?: { socket: AppWebSocket; page: number | undefined }
}
type UserFilters =
  | { authenticated: boolean }
  | { player: SteamId64 }
  | { players: SteamId64[] }
  | { url: string }
  | { urls: string[] }
  | { socket: AppWebSocket }

function mergeFilters(base: Filters, additional: UserFilters) {
  if ('authenticated' in additional) {
    base.authenticated = additional.authenticated
  }

  if ('player' in additional) {
    base.players ??= new Set()
    base.players.add(additional.player)
  }

  if ('players' in additional) {
    base.players ??= new Set()
    additional.players.forEach(player => base.players!.add(player))
  }

  if ('url' in additional) {
    base.urls ??= new Set()
    base.urls.add(additional.url)
  }

  if ('urls' in additional) {
    base.urls ??= new Set()
    additional.urls.forEach(url => base.urls!.add(url))
  }

  if ('socket' in additional) {
    base.socket = { socket: additional.socket, page: additional.socket.page }
  }
  return base
}

class BroadcastOperator {
  constructor(
    public readonly app: FastifyInstance,
    private readonly filters: Filters,
  ) {}

  to(filter: UserFilters) {
    return new BroadcastOperator(this.app, mergeFilters(this.filters, filter))
  }

  send(message: MessageFn, options: { key?: string } = {}) {
    this.sendAll([{ message, ...options }])
  }

  // several messages to the same recipients, each with its own key
  sendAll(messages: { message: MessageFn; key?: string | undefined }[]) {
    const recipients = this.sockets()
    // lets the client drop messages addressed to a page it has already left
    const pageScoped = !!this.filters.urls || !!this.filters.socket
    for (const socket of recipients) {
      for (const { message, key } of messages) {
        void send(socket, message, pageScoped ? pageTag(socket) : '', key)
      }
    }
    broadcastRecipients.record(recipients.length)
  }

  // the signed-in players this broadcast would reach
  players(): SteamId64[] {
    return this.sockets().flatMap(socket => (socket.player ? [socket.player.steamId] : []))
  }

  private sockets() {
    const clients = this.app.websocketServer.clients as Set<AppWebSocket>
    const { socket: only } = this.filters
    const candidates = only
      ? clients.has(only.socket) && only.socket.page === only.page
        ? [only.socket]
        : []
      : [...clients]
    return candidates.filter(socket => {
      if (
        'authenticated' in this.filters &&
        Boolean(socket.player) !== this.filters.authenticated
      ) {
        return false
      }

      if (
        this.filters.players &&
        (!socket.player || !this.filters.players.has(socket.player.steamId))
      ) {
        return false
      }

      return !this.filters.urls || (!!socket.currentUrl && this.filters.urls.has(socket.currentUrl))
    })
  }
}

export class Gateway extends EventEmitter implements Broadcaster {
  constructor(public readonly app: FastifyInstance) {
    super()
  }

  override on<T extends keyof GatewayEvents>(
    eventName: T,
    listener: (socket: AppWebSocket, ...args: GatewayEventParams<T>) => void,
  ): this {
    super.on(eventName, listener)
    return this
  }

  broadcast(message: MessageFn) {
    let recipients = 0
    this.app.websocketServer.clients.forEach(async client => {
      recipients++
      await send(client as AppWebSocket, message)
    })
    broadcastRecipients.record(recipients)
  }

  // one client wherever it is, unlike a page-scoped `to({ socket })`
  sendTo(socket: AppWebSocket, message: MessageFn, options: { key?: string } = {}) {
    void send(socket, message, '', options.key)
  }

  to(filter: UserFilters): BroadcastOperator {
    return new BroadcastOperator(this.app, mergeFilters({}, filter))
  }

  parse(socket: AppWebSocket, message: string) {
    try {
      const parsed = clientMessage.parse(JSON.parse(message))
      if ('navigated' in parsed) {
        socket.page = parsed.page
        if (!socket.currentUrl) {
          socket.currentUrl = parsed.navigated
          this.emit('ready', socket)
        } else {
          const previousUrl = socket.currentUrl
          socket.currentUrl = parsed.navigated
          this.emit('navigated', socket, parsed.navigated, previousUrl)
        }
        return
      }

      if (!socket.player) {
        return
      }

      // all the other calls are for authenticated clients only
      if ('join' in parsed) {
        this.emit('queue:join', socket, parsed.join)
      } else if ('leave' in parsed) {
        this.emit('queue:leave', socket)
      } else if ('ready' in parsed) {
        this.emit('queue:readyup', socket)
      } else if ('votemap' in parsed) {
        this.emit('queue:votemap', socket, parsed.votemap)
      } else if ('markasfriend' in parsed) {
        this.emit('queue:markasfriend', socket, parsed.markasfriend)
      } else if ('togglerole' in parsed) {
        this.emit('queue:togglerole', socket, parsed.togglerole)
      } else if ('togglevolunteer' in parsed) {
        this.emit('queue:togglevolunteer', socket)
      } else if ('banmap' in parsed) {
        this.emit('queue:banmap', socket, parsed.banmap)
      } else if ('pickplayer' in parsed) {
        this.emit('queue:pick', socket, parsed.pickplayer, parsed.pickrole)
      } else if ('canceldraft' in parsed) {
        this.emit('queue:canceldraft', socket)
      } else if ('prereadytoggle' in parsed) {
        this.emit('queue:togglepreready', socket)
      } else if ('audioReady' in parsed) {
        this.emit('queue:audiostatus', socket, parsed.audioReady)
      }
    } catch (error) {
      logger.error({ error }, `failed to parse message: ${message}`)
    }
  }
}
