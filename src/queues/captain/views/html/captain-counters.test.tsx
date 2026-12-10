import { afterEach, expect, it, vi } from 'vitest'
import { parse } from 'node-html-parser'
import { secondsToMilliseconds } from 'date-fns'
import { QueueState } from '../../../../database/models/queue-state.model'
import { Gamemode } from '../../../../shared/types/gamemode'
import type { PoolView } from '../../types/pool-view'
import { CaptainCounters } from './captain-counters'

const startedAt = new Date('2026-12-09T12:00:00Z')
const readyPhase = {
  token: 'round',
  startedAt,
  readyUpDeadline: startedAt,
  deadline: startedAt,
}
const draftCountdown = {
  startedAt,
  deadline: new Date(startedAt.getTime() + secondsToMilliseconds(10)),
}
const view = {
  state: QueueState.ready,
  readyPhase: { ...readyPhase, draftCountdown },
  readiness: { players: 13, requiredPlayers: 12, coveredRoles: 6, volunteers: 2 },
} as PoolView
const render = (subject: PoolView) =>
  parse(String(CaptainCounters({ queue: { gamemode: Gamemode.sixes }, view: subject })))

afterEach(() => vi.useRealTimers())

it('counts down to the draft in the header', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(startedAt.getTime() + secondsToMilliseconds(2.5)))
  const html = render(view)
  expect(html.textContent).toContain('Starting draft in 8 seconds...')
  expect(html.querySelector('[data-countdown]')?.getAttribute('data-countdown-unit')).toBe(
    'seconds',
  )
})

it('shows no countdown before everybody is ready', () => {
  const html = render({ ...view, readyPhase })
  expect(html.textContent).not.toContain('Starting draft')
})
