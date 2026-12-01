import { differenceInSeconds } from 'date-fns'
import { omit } from 'es-toolkit'
import type { UpdateFilter } from 'mongodb'
import type { LogLineEvent } from './decode-log-line'
import type { GameModel } from '../database/models/game.model'
import type { GameRoundProgressModel } from '../database/models/game-round-progress.model'
import {
  GameEventType,
  type GameEventModel,
  type PlayerJoinedGameServer,
  type PlayerJoinedGameServerTeam,
  type PlayerLeftGameServer,
  type RoundEnded,
} from '../database/models/game-event.model'
import { PlayerConnectionStatus } from '../database/models/game-slot.model'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { Tf2Team } from '../shared/types/tf2-team'
import { isStopwatchRound } from './is-stopwatch-round'
import { isStopwatchGame } from './is-stopwatch-game'

export type MatchState = Omit<GameRoundProgressModel, 'gameNumber'>

export type MatchCommand =
  | { type: 'start' }
  | { type: 'restart' }
  | { type: 'end' }
  | { type: 'update'; update: UpdateFilter<GameModel> }
  | {
      type: 'set connection'
      player: SteamId64
      status: PlayerConnectionStatus
      event: PlayerJoinedGameServer | PlayerJoinedGameServerTeam | PlayerLeftGameServer
    }

type Score = Record<Tf2Team, number>

/**
 * The match tracker's rules: given a game's state and its next log line, in
 * log order, returns the next state and what to do to the game. `game` is the
 * game as it is after every earlier line was applied.
 */
export function matchTransition(
  state: MatchState,
  event: LogLineEvent,
  game: { score?: GameModel['score']; events: readonly GameEventModel[] },
  now: Date,
): { state: MatchState; commands: MatchCommand[] } {
  const score: Score = { [Tf2Team.blu]: game.score?.blu ?? 0, [Tf2Team.red]: game.score?.red ?? 0 }

  switch (event.type) {
    case 'round start': {
      // Game servers log Round_Start on map load and on every round; the
      // lifecycle ignores the starts that don't apply.
      const commands: MatchCommand[] = [{ type: 'start' }]
      let next: MatchState = { ...omit(state, ['round']), seenRoundStart: true }

      if (state.swapPending) {
        commands.push({
          type: 'update',
          update: { $push: { events: { at: now, event: GameEventType.teamsSwapped } } },
        })
        next.swapPending = false
      }

      // TF2 logs Round_Start once per regular round, but twice within the same
      // second (occasionally straddling a second boundary) when a tournament
      // match (re)starts. A regular round transition always has a Round_Win or a
      // Round_Stalemate between two Round_Starts (both clear lastRoundStart), so
      // a pair ≤1s apart can only be the (re)start doubling — even when log
      // lines arrive with compressed timestamps, as in e2e log replays. The pair
      // at the initial match start is expected; a pair preceded by an earlier
      // Round_Start means the match was restarted mid-game (everyone left to
      // spectator, an admin re-exec'd the config, mp_tournament_restart) and
      // the server reset its scoreboard: rounds won before no longer count.
      const last = state.lastRoundStart
      if (last && Math.abs(differenceInSeconds(event.at, last.at)) <= 1) {
        if (last.precededByRoundStart) {
          commands.push({ type: 'restart' })
          next = { seenRoundStart: true }
        }
      } else {
        next.lastRoundStart = { at: event.at, precededByRoundStart: state.seenRoundStart ?? false }
      }
      return { state: next, commands }
    }

    case 'round win':
      return roundUpdated(omit(state, ['lastRoundStart']), { winner: event.winner }, score, now)

    case 'round stalemate':
      // a stalemate ends a round with no Round_Win line
      return { state: omit(state, ['lastRoundStart']), commands: [] }

    case 'round length':
      return roundUpdated(state, { lengthMs: event.lengthMs }, score, now)

    case 'score reported':
      return roundUpdated(
        state,
        { score: { ...state.round?.score, [event.team]: event.score } },
        score,
        now,
      )

    case 'point captured': {
      const captures = state.round?.captures ?? {}
      return {
        state: {
          ...state,
          round: {
            ...state.round,
            captures: {
              ...captures,
              [event.team]: [...(captures[event.team] ?? []), event.controlPoint],
            },
          },
        },
        commands: [],
      }
    }

    case 'final score reported':
      return {
        state,
        commands: [
          { type: 'update', update: finalScoreUpdate(event.team, event.score, score, game.events) },
        ],
      }

    case 'game over':
      return { state: {}, commands: [{ type: 'end' }] }

    case 'logs uploaded':
      return { state, commands: [{ type: 'update', update: { $set: { logsUrl: event.logsUrl } } }] }

    case 'demo uploaded':
      return { state, commands: [{ type: 'update', update: { $set: { demoUrl: event.demoUrl } } }] }

    case 'player connected':
      return {
        state,
        commands: [
          {
            type: 'set connection',
            player: event.steamId,
            status: PlayerConnectionStatus.joining,
            event: { at: now, event: GameEventType.playerJoinedGameServer, player: event.steamId },
          },
        ],
      }

    case 'player joined team':
      return {
        state,
        commands: [
          {
            type: 'set connection',
            player: event.steamId,
            status: PlayerConnectionStatus.connected,
            event: {
              at: now,
              event: GameEventType.playerJoinedGameServerTeam,
              player: event.steamId,
              team: event.team,
            },
          },
        ],
      }

    case 'player disconnected':
      return {
        state,
        commands: [
          {
            type: 'set connection',
            player: event.steamId,
            status: PlayerConnectionStatus.offline,
            event: { at: now, event: GameEventType.playerLeftGameServer, player: event.steamId },
          },
        ],
      }

    case 'player said':
    case 'invalid player':
      return { state, commands: [] }
  }
}

// TF2 reports a round's outcome across Round_Win, Round_Length and the
// per-team score lines, in any order; the round is committed once all arrived
function roundUpdated(
  state: MatchState,
  patch: NonNullable<MatchState['round']>,
  previousScore: Score,
  now: Date,
): { state: MatchState; commands: MatchCommand[] } {
  const round = { ...state.round, ...patch }
  const { winner, lengthMs } = round
  const blu = round.score?.blu
  const red = round.score?.red
  if (winner === undefined || lengthMs === undefined || blu === undefined || red === undefined) {
    return { state: { ...state, round }, commands: [] }
  }

  const next = omit(state, ['round'])
  if (blu === previousScore.blu && red === previousScore.red) {
    return { state: next, commands: [] }
  }

  const score: Score = { [Tf2Team.blu]: blu, [Tf2Team.red]: red }
  const captures = {
    [Tf2Team.blu]: round.captures?.blu ?? [],
    [Tf2Team.red]: round.captures?.red ?? [],
  }

  // On stopwatch (attack/defend & payload) rounds TF2 switches the teams'
  // sides afterwards. The swap is recorded when the next round starts so the
  // final round doesn't produce a trailing swap.
  if (isStopwatchRound({ previousScore, score, captures })) {
    next.swapPending = true
  }

  return {
    state: next,
    commands: [
      {
        type: 'update',
        update: {
          $set: { 'score.blu': blu, 'score.red': red },
          $push: {
            events: {
              at: now,
              event: GameEventType.roundEnded,
              winner,
              lengthMs,
              score,
              captures,
            },
          },
        },
      },
    ],
  }
}

/**
 * On attack/defend & payload maps, TF2 never updates the "Team X final score"
 * counters, so they always report 0:0. These are stopwatch maps: each team
 * attacks once (the attacking team is always the in-game "Blue") and the teams
 * swap sides between rounds. TF2 already decides the winner of every round via
 * its Round_Win events, and that decision accounts for the swap — the roster
 * that set the benchmark keeps it after switching colours. The map is therefore
 * won 1:0 by the winner of the last round, which matches how logs.tf derives
 * the score for these maps.
 */
function finalScoreUpdate(
  team: Tf2Team,
  reported: number,
  current: Score,
  events: readonly GameEventModel[],
): UpdateFilter<GameModel> {
  const score = { ...current, [team]: reported }
  const rounds = events.filter(
    (event): event is RoundEnded => event.event === GameEventType.roundEnded,
  )
  const lastRound = rounds[rounds.length - 1]
  if (score.blu !== 0 || score.red !== 0 || !lastRound || !isStopwatchGame(events)) {
    return { $set: { [`score.${team}`]: reported } }
  }

  return {
    $set: {
      'score.blu': lastRound.winner === Tf2Team.blu ? 1 : 0,
      'score.red': lastRound.winner === Tf2Team.red ? 1 : 0,
    },
  }
}
