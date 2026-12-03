import type { z } from 'zod'
import type { MapPoolEntry } from '../database/models/map-pool-entry.model'
import type { createQueueSchema } from '../database/models/queue.model'
import { Gamemode } from '../shared/types/gamemode'
import { defaultMapPool } from './default-map-pool'

export type QueuePreset = z.input<typeof createQueueSchema> & {
  maps: MapPoolEntry[]
  // the admin panel lists presets under these headings, in this array's order
  group: '6v6' | '9v9 · Highlander' | 'Other formats'
  // what the preset is, whatever admins rename the queue to
  eyebrow: string
  description: string
}

// Example restriction for the restricted presets: only players an admin has rated above the
// default skill can join.
const restricted = { skillThreshold: 2, requireVerification: true }

export const queuePresets: QueuePreset[] = [
  {
    slug: 'auto-6v6',
    name: '6v6',
    gamemode: Gamemode.sixes,
    launchMode: 'auto',
    maps: defaultMapPool(Gamemode.sixes),
    group: '6v6',
    eyebrow: '6v6 · Auto',
    description: 'Skill-balanced classic sixes.',
  },
  {
    slug: 'auto-6v6-restricted',
    name: '🔒 6v6',
    gamemode: Gamemode.sixes,
    launchMode: 'auto',
    ...restricted,
    maps: defaultMapPool(Gamemode.sixes),
    group: '6v6',
    eyebrow: '6v6 · Auto · Restricted',
    description: 'Verified, rated players only.',
  },
  {
    slug: 'captain-6v6',
    name: '👑 6v6',
    gamemode: Gamemode.sixes,
    launchMode: 'captain',
    maps: defaultMapPool(Gamemode.sixes),
    group: '6v6',
    eyebrow: '6v6 · Captain',
    description: 'Captains draft both teams.',
  },
  {
    slug: 'auto-9v9',
    name: '9v9',
    gamemode: Gamemode.highlander,
    launchMode: 'auto',
    maps: defaultMapPool(Gamemode.highlander),
    group: '9v9 · Highlander',
    eyebrow: '9v9 · Auto',
    description: 'Skill-balanced highlander.',
  },
  {
    slug: 'auto-9v9-restricted',
    name: '🔒 9v9',
    gamemode: Gamemode.highlander,
    launchMode: 'auto',
    ...restricted,
    maps: defaultMapPool(Gamemode.highlander),
    group: '9v9 · Highlander',
    eyebrow: '9v9 · Auto · Restricted',
    description: 'Verified, rated players only.',
  },
  {
    slug: 'captain-9v9',
    name: '👑 9v9',
    gamemode: Gamemode.highlander,
    launchMode: 'captain',
    maps: defaultMapPool(Gamemode.highlander),
    group: '9v9 · Highlander',
    eyebrow: '9v9 · Captain',
    description: 'Captains draft both teams.',
  },
  {
    slug: 'auto-bball',
    name: 'BBall',
    gamemode: Gamemode.bball,
    launchMode: 'auto',
    maps: defaultMapPool(Gamemode.bball),
    group: 'Other formats',
    eyebrow: 'BBall · Auto',
    description: '2v2 soldiers, ball maps.',
  },
  {
    slug: 'auto-ultiduo',
    name: 'Ultiduo',
    gamemode: Gamemode.ultiduo,
    launchMode: 'auto',
    maps: defaultMapPool(Gamemode.ultiduo),
    group: 'Other formats',
    eyebrow: 'Ultiduo · Auto',
    description: 'Soldier and medic duos.',
  },
  {
    slug: 'auto-4v4',
    name: '4v4',
    gamemode: Gamemode.fours,
    launchMode: 'auto',
    maps: defaultMapPool(Gamemode.fours),
    group: 'Other formats',
    eyebrow: '4v4 · Auto',
    description: 'Skill-balanced KOTH fours.',
  },
  {
    slug: 'auto-ultitrio',
    name: 'Ultitrio',
    gamemode: Gamemode.ultitrio,
    launchMode: 'auto',
    maps: defaultMapPool(Gamemode.ultitrio),
    group: 'Other formats',
    eyebrow: 'Ultitrio · Auto',
    description: 'Scout, soldier, medic trios.',
  },
]
