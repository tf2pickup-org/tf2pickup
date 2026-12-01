import { keyedMutex } from '../utils/keyed-mutex'

// held by the match tracker per log secret and per game number
export const matchTrackerMutex = keyedMutex()
