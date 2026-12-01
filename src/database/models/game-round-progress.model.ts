import type { Tf2Team } from '../../shared/types/tf2-team'
import type { GameNumber } from './game.model'

/**
 * The match tracker's state for one game (see trackMatch). TF2 reports a
 * round's outcome across several log lines (Round_Win, Round_Length, the
 * per-team score), so the round is assembled here and committed as a
 * `roundEnded` game event once complete. Persisted so that a partially
 * observed round, a pending side swap and the Round_Start history used to
 * detect a tournament restart all survive an app restart. Removed when the
 * match ends; expires for games that end without a Game_Over line.
 */
export interface GameRoundProgressModel {
  gameNumber: GameNumber

  // fields of the round currently being assembled; absent once committed
  round?: {
    winner?: Tf2Team
    lengthMs?: number
    score?: Partial<Record<Tf2Team, number>>
    captures?: Partial<Record<Tf2Team, number[]>>
  }

  // the teams will switch sides when the next round starts (stopwatch maps);
  // deferred to the next round start so the final round produces no trailing swap
  swapPending?: boolean

  // the last Round_Start line, cleared when a round ends, and whether any
  // Round_Start was logged before it this match
  lastRoundStart?: { at: Date; precededByRoundStart: boolean }
  seenRoundStart?: boolean

  expiresAt?: Date
}
