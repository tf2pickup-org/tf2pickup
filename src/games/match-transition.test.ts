import { describe, it, expect } from 'vitest'
import { matchTransition, type MatchCommand, type MatchState } from './match-transition'
import type { LogLineEvent } from './decode-log-line'
import { GameEventType } from '../database/models/game-event.model'
import { PlayerConnectionStatus } from '../database/models/game-slot.model'
import type { GameModel } from '../database/models/game.model'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { Tf2Team } from '../shared/types/tf2-team'

const now = new Date('2026-12-01T12:00:00Z')

type Game = Parameters<typeof matchTransition>[2]

function play(events: LogLineEvent[], game: Game = { score: { blu: 0, red: 0 }, events: [] }) {
  let state: MatchState = {}
  const commands: MatchCommand[] = []
  for (const event of events) {
    const result = matchTransition(state, event, game, now)
    state = result.state
    commands.push(...result.commands)
  }
  return { state, commands }
}

const roundStart = (at: string): LogLineEvent => ({ type: 'round start', at: new Date(at) })

function round(opts: {
  winner: Tf2Team
  score: { blu: number; red: number }
  captures?: { blu: number[]; red: number[] }
}): LogLineEvent[] {
  return [
    ...(opts.captures?.blu ?? []).map((controlPoint): LogLineEvent => ({
      type: 'point captured',
      team: Tf2Team.blu,
      controlPoint,
    })),
    ...(opts.captures?.red ?? []).map((controlPoint): LogLineEvent => ({
      type: 'point captured',
      team: Tf2Team.red,
      controlPoint,
    })),
    { type: 'round win', winner: opts.winner },
    { type: 'round length', lengthMs: 300_000 },
    { type: 'score reported', team: Tf2Team.blu, score: opts.score.blu },
    { type: 'score reported', team: Tf2Team.red, score: opts.score.red },
  ]
}

const types = (commands: MatchCommand[]) => commands.map(({ type }) => type)
const teamsSwapped: MatchCommand = {
  type: 'update',
  update: { $push: { events: { at: now, event: GameEventType.teamsSwapped } } },
}

describe('matchTransition', () => {
  describe('round start', () => {
    it('starts the game', () => {
      expect(play([roundStart('2026-07-13T17:44:53')]).commands).toEqual([{ type: 'start' }])
    })

    it('restarts the game on a doubled round start mid-game', () => {
      // the real sequence of https://tf2pickup.pl/games/7615: the round started
      // at 17:35:10 was aborted (everyone left to spectator) and the match was
      // restarted at 17:39:30
      const { commands } = play([
        roundStart('2026-07-13T17:35:10'),
        roundStart('2026-07-13T17:39:30'),
        roundStart('2026-07-13T17:39:30'),
      ])
      expect(types(commands)).toEqual(['start', 'start', 'start', 'restart'])
    })

    it('restarts the game on a doubled round start straddling a second boundary mid-game', () => {
      const { commands } = play([
        roundStart('2026-07-13T17:30:00'),
        roundStart('2026-07-13T17:35:10'),
        roundStart('2026-07-13T17:35:11'),
      ])
      expect(types(commands)).toContain('restart')
    })

    it.each([
      ['the doubled round start at the initial match start', ['17:33:28', '17:33:28']],
      // real case: https://logs.tf/4084159
      ['the initial doubled round start straddling a second boundary', ['16:35:01', '16:35:02']],
      ['round starts at different times', ['18:01:44', '18:07:40']],
    ])('does not restart the game for %s', (_, times) => {
      const { commands } = play(times.map(time => roundStart(`2026-07-13T${time}`)))
      expect(types(commands)).not.toContain('restart')
    })

    it.each<[string, LogLineEvent]>([
      // stalemates end a round with no Round_Win line
      ['ended in a stalemate', { type: 'round stalemate' }],
      // log replays re-stamp lines with the current time, so consecutive rounds
      // can share a timestamp
      ['was won', { type: 'round win', winner: Tf2Team.blu }],
    ])('does not restart the game when a round %s in between', (_, roundEnd) => {
      const { commands } = play([
        roundStart('2026-05-16T16:46:17'),
        roundEnd,
        roundStart('2026-05-16T16:46:17'),
      ])
      expect(types(commands)).not.toContain('restart')
    })

    it("drops a stalemated round's captures and scores when the next round starts", () => {
      const { state } = play([
        roundStart('2026-05-16T16:38:04'),
        { type: 'point captured', team: Tf2Team.blu, controlPoint: 2 },
        { type: 'round stalemate' },
        { type: 'score reported', team: Tf2Team.red, score: 1 },
        { type: 'score reported', team: Tf2Team.blu, score: 1 },
        roundStart('2026-05-16T16:46:34'),
      ])
      expect(state.round).toBeUndefined()
    })

    it('drops the round in progress and a pending swap on restart', () => {
      const { state } = play([
        roundStart('2026-07-13T17:30:00'),
        { type: 'point captured', team: Tf2Team.blu, controlPoint: 0 },
        roundStart('2026-07-13T17:35:10'),
        roundStart('2026-07-13T17:35:10'),
      ])
      expect(state).toEqual({ seenRoundStart: true })
    })
  })

  describe('round end', () => {
    it('commits the round once it is complete', () => {
      const { commands, state } = play(
        round({
          winner: Tf2Team.blu,
          score: { blu: 4, red: 0 },
          captures: { blu: [0, 1], red: [] },
        }),
      )
      expect(commands).toEqual([
        {
          type: 'update',
          update: {
            $set: { 'score.blu': 4, 'score.red': 0 },
            $push: {
              events: {
                at: now,
                event: GameEventType.roundEnded,
                winner: Tf2Team.blu,
                lengthMs: 300_000,
                score: { blu: 4, red: 0 },
                captures: { blu: [0, 1], red: [] },
              },
            },
          },
        },
      ])
      expect(state.round).toBeUndefined()
    })

    it('commits the round whatever order its lines arrive in', () => {
      const lines = round({ winner: Tf2Team.red, score: { blu: 0, red: 1 } }).reverse()
      expect(types(play(lines).commands)).toEqual(['update'])
    })

    it('does not commit a round that leaves the score as it is', () => {
      const { commands, state } = play(round({ winner: Tf2Team.red, score: { blu: 1, red: 2 } }), {
        score: { blu: 1, red: 2 },
        events: [],
      })
      expect(commands).toEqual([])
      expect(state.round).toBeUndefined()
    })
  })

  describe('teams swap', () => {
    it('records the swap when the round after a stopwatch round starts', () => {
      // attack/defend round: blu caps 4 control points, score jumps 0 -> 4
      const stopwatchRound = round({
        winner: Tf2Team.blu,
        score: { blu: 4, red: 0 },
        captures: { blu: [0, 1, 2, 3], red: [] },
      })
      expect(play(stopwatchRound).commands).not.toContainEqual(teamsSwapped)
      expect(play([...stopwatchRound, roundStart('2026-06-13T23:40:00')]).commands).toContainEqual(
        teamsSwapped,
      )
    })

    it.each([
      // both teams capture and the score only grows by 1 (round counter)
      ['a cp/koth round', { blu: 1, red: 0 }, { blu: [0, 1], red: [2, 3] }],
      // a score jump > 1 without any captures (e.g. ctf/bball) is not a swap
      ['a round with no captures', { blu: 3, red: 0 }, { blu: [], red: [] }],
    ])('does not swap after %s', (_, score, captures) => {
      const { commands } = play([
        ...round({ winner: Tf2Team.blu, score, captures }),
        roundStart('2026-06-13T23:40:00'),
      ])
      expect(commands).not.toContainEqual(teamsSwapped)
    })

    it('does not leave a trailing swap when the match ends after a stopwatch round', () => {
      const { commands } = play([
        ...round({
          winner: Tf2Team.blu,
          score: { blu: 4, red: 0 },
          captures: { blu: [0], red: [] },
        }),
        { type: 'game over' },
        roundStart('2026-06-13T23:40:00'),
      ])
      expect(commands).not.toContainEqual(teamsSwapped)
    })
  })

  describe('game over', () => {
    it('ends the game and clears the state', () => {
      const { commands, state } = play([roundStart('2026-07-13T17:30:00'), { type: 'game over' }])
      expect(commands).toContainEqual({ type: 'end' })
      expect(state).toEqual({})
    })
  })

  describe('final score', () => {
    const roundEnded = (
      winner: Tf2Team,
      score: { blu: number; red: number },
      captures: { blu: number[]; red: number[] },
    ) => ({
      event: GameEventType.roundEnded as const,
      at: now,
      winner,
      lengthMs: 300_000,
      score,
      captures,
    })

    const finalScore = (team: Tf2Team, score: number): LogLineEvent => ({
      type: 'final score reported',
      team,
      score,
    })

    it('stores the reported final score', () => {
      const { commands } = play([finalScore(Tf2Team.red, 3)], {
        score: { blu: 2, red: 3 },
        events: [roundEnded(Tf2Team.red, { blu: 2, red: 3 }, { blu: [0], red: [1] })],
      })
      expect(commands).toEqual([{ type: 'update', update: { $set: { 'score.red': 3 } } }])
    })

    it('awards an attack/defend map reporting a broken 0:0 to the last round winner', () => {
      // attack/defend stopwatch: blu always attacks, but the rosters swap between
      // rounds. round 1 blu caps everything (sets the benchmark); round 2 blu
      // fails to beat it, so the defenders (red) win the last round and the map.
      const { commands } = play([finalScore(Tf2Team.red, 0)], {
        score: { blu: 0, red: 0 },
        events: [
          roundEnded(Tf2Team.blu, { blu: 5, red: 0 }, { blu: [0, 1, 2, 3, 4], red: [] }),
          roundEnded(Tf2Team.red, { blu: 4, red: 5 }, { blu: [0, 1, 2, 3], red: [] }),
        ],
      })
      expect(commands).toEqual([
        { type: 'update', update: { $set: { 'score.blu': 0, 'score.red': 1 } } },
      ])
    })

    it('only recomputes once both teams reported a 0 final score', () => {
      const events = [roundEnded(Tf2Team.blu, { blu: 4, red: 0 }, { blu: [0, 1, 2, 3], red: [] })]
      expect(
        play([finalScore(Tf2Team.red, 0)], { score: { blu: 4, red: 4 }, events }).commands,
      ).toEqual([{ type: 'update', update: { $set: { 'score.red': 0 } } }])
      expect(
        play([finalScore(Tf2Team.blu, 0)], { score: { blu: 4, red: 0 }, events }).commands,
      ).toEqual([{ type: 'update', update: { $set: { 'score.blu': 1, 'score.red': 0 } } }])
    })

    it.each([
      ['on symmetric maps', [roundEnded(Tf2Team.blu, { blu: 0, red: 0 }, { blu: [0], red: [2] })]],
      ['when no rounds were recorded', []],
    ])('keeps a 0:0 final score %s', (_, events) => {
      const { commands } = play([finalScore(Tf2Team.blu, 0)], { score: { blu: 0, red: 0 }, events })
      expect(commands).toEqual([{ type: 'update', update: { $set: { 'score.blu': 0 } } }])
    })
  })

  describe('players', () => {
    const player = '76561197960278073' as SteamId64

    it.each<[string, LogLineEvent, PlayerConnectionStatus, Record<string, unknown>]>([
      [
        'connected',
        { type: 'player connected', steamId: player, ipAddress: '127.0.0.1' },
        PlayerConnectionStatus.joining,
        { event: GameEventType.playerJoinedGameServer },
      ],
      [
        'joined team',
        { type: 'player joined team', steamId: player, team: Tf2Team.blu },
        PlayerConnectionStatus.connected,
        { event: GameEventType.playerJoinedGameServerTeam, team: Tf2Team.blu },
      ],
      [
        'disconnected',
        { type: 'player disconnected', steamId: player },
        PlayerConnectionStatus.offline,
        { event: GameEventType.playerLeftGameServer },
      ],
    ])('records player %s as a connection status change', (_, event, status, logEntry) => {
      expect(play([event]).commands).toEqual([
        { type: 'set connection', player, status, event: { at: now, player, ...logEntry } },
      ])
    })
  })

  it.each<[string, LogLineEvent, Partial<GameModel>]>([
    [
      'logs',
      { type: 'logs uploaded', logsUrl: 'http://logs.tf/1' },
      { logsUrl: 'http://logs.tf/1' },
    ],
    [
      'demo',
      { type: 'demo uploaded', demoUrl: 'https://demos.tf/1' },
      { demoUrl: 'https://demos.tf/1' },
    ],
  ])('stores the %s url', (_, event, $set) => {
    expect(play([event]).commands).toEqual([{ type: 'update', update: { $set } }])
  })
})
