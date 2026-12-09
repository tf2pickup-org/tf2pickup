export interface ReadyPhase {
  token: string
  startedAt: Date
  readyUpDeadline: Date
  deadline: Date
  // set once the pool is full and everybody is ready; the draft starts at its deadline
  draftCountdown?: { startedAt: Date; deadline: Date }
}
