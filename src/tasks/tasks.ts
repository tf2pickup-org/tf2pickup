import { z } from 'zod'
import { steamId64 } from '../shared/schemas/steam-id-64'
import { gameNumber } from '../games/schemas/game-number'
import { queueId } from '../queues/schemas/queue-id'

export const tasksSchema = z.discriminatedUnion('name', [
  z.object({
    name: z.literal('etf2l:syncPlayerProfile'),
    args: z.object({
      player: steamId64,
    }),
  }),
  z.object({
    name: z.literal('onlinePlayers:validatePlayer'),
    args: z.object({
      player: steamId64,
    }),
  }),
  z.object({
    name: z.literal('games:autoSubstitutePlayer'),
    args: z.object({
      gameNumber: gameNumber,
      player: steamId64,
    }),
  }),
  z.object({
    name: z.literal('games.freePlayer'),
    args: z.object({
      player: steamId64,
    }),
  }),
  z.object({
    name: z.literal('mumble.cleanupChannel'),
    args: z.object({
      gameNumber,
    }),
  }),
  z.object({
    name: z.literal('preReady:cancel'),
    args: z.object({
      player: steamId64,
    }),
  }),
  z.object({
    name: z.literal('queue:readyUpTimeout'),
    args: z.object({ queue: queueId }),
  }),
  z.object({
    name: z.literal('queue:unready'),
    args: z.object({ queue: queueId }),
  }),
  z.object({
    name: z.literal('queue/captain:readyUpTimeout'),
    args: z.object({ queue: queueId, token: z.string() }),
  }),
  z.object({
    name: z.literal('queue/captain:readyStateTimeout'),
    args: z.object({ queue: queueId, token: z.string() }),
  }),
  z.object({
    name: z.literal('queue/captain:draftStart'),
    args: z.object({ queue: queueId, token: z.string() }),
  }),
  z.object({
    name: z.literal('queue/captain:turnTimeout'),
    args: z.object({
      queue: queueId,
      token: z.string(),
      turn: z.number().int(),
      phase: z.enum(['pick', 'ban']).optional(),
    }),
  }),
  z.object({
    name: z.literal('staticGameServers:free'),
    args: z.object({ id: z.string() }),
  }),
  z.object({
    name: z.literal('servemeTf:endReservation'),
    args: z.object({ id: z.number() }),
  }),
  z.object({
    name: z.literal('logsTf:uploadLogs'),
    args: z.object({ gameNumber }),
  }),
  z.object({
    name: z.literal('logsTf:fetchLog'),
    args: z.object({ gameNumber, logId: z.number() }),
  }),
])

type TasksT = z.infer<typeof tasksSchema>

export type TaskArgs = {
  [name in TasksT['name']]: Extract<TasksT, { name: name }>['args']
}

export type Tasks = {
  [name in TasksT['name']]: (args: TaskArgs[name]) => void | Promise<void>
}

export const tasks: Partial<Tasks> = {}
