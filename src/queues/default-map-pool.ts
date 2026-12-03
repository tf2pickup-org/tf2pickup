import type { MapPoolEntry } from '../database/models/map-pool-entry.model'
import { Gamemode } from '../shared/types/gamemode'

// Map pools are the maps most played on live tf2pickup.org instances (and on logs.tf for bball);
// exec configs come from https://github.com/ETF2L/gameserver-configs. ETF2L has no 4v4 or
// ultitrio configs, so those presets exec none.
const sixesMaps: MapPoolEntry[] = [
  ...[
    'cp_process_f12',
    'cp_sunshine',
    'cp_gullywash_f9',
    'cp_snakewater_final1',
    'cp_sultry_b8a',
    'cp_metalworks_f7',
    'cp_granary_pro_rc17a3',
    'cp_reckoner_rc6',
  ].map(name => ({ name, execConfig: 'etf2l_6v6_5cp' })),
  ...['koth_product_final', 'koth_bagel_rc12'].map(name => ({
    name,
    execConfig: 'etf2l_6v6_koth',
  })),
]

const highlanderMaps: MapPoolEntry[] = [
  ...[
    'koth_product_final',
    'koth_proot_b5b',
    'koth_warmtic_f10',
    'koth_ashville_final1',
    'koth_proside_v1',
    'koth_cascade_rc2',
  ].map(name => ({ name, execConfig: 'etf2l_9v9_koth' })),
  ...['pl_upward_f12', 'pl_vigil_rc10'].map(name => ({
    name,
    execConfig: 'etf2l_9v9_stopwatch',
  })),
]

const ultiduoMaps: MapPoolEntry[] = [
  'ultiduo_baloo_v2',
  'ultiduo_process_f9',
  'ultiduo_grove_b4',
  'ultiduo_lookout_b1',
  'koth_ultiduo_r_b7',
  'ultiduo_babty_f3',
  'ultiduo_seclusion_b3',
].map(name => ({ name, execConfig: 'etf2l_ultiduo' }))

const bballMaps: MapPoolEntry[] = [
  'bball_tf_v2',
  'ctf_ballin_sky',
  'bball_ozone_ozf',
  'bball_royal4',
  'ctf_ballin_comptf',
  'bball_alpine_b4',
].map(name => ({ name, execConfig: 'etf2l_bball' }))

const foursMaps: MapPoolEntry[] = [
  'koth_product_final',
  'koth_bagel_rc12',
  'koth_harter_rc1',
  'koth_maple_ridge_rc2',
  'koth_badlands',
  'koth_airfield_b7',
  'koth_highpass',
].map(name => ({ name }))

const ultitrioMaps: MapPoolEntry[] = [
  'ulti_fira_b2a',
  'ultitrio_caffa_final8',
  'ultitrio_aesthetic_b9',
  'ultitrio_eruption_v4',
  'ultitrio_dockport_final6',
  'ultitrio_staten_b2',
].map(name => ({ name }))

const mapPools: Record<Gamemode, MapPoolEntry[]> = {
  [Gamemode.sixes]: sixesMaps,
  [Gamemode.highlander]: highlanderMaps,
  [Gamemode.ultiduo]: ultiduoMaps,
  [Gamemode.bball]: bballMaps,
  [Gamemode.fours]: foursMaps,
  [Gamemode.ultitrio]: ultitrioMaps,
}

// The map pool a new custom queue of this gamemode starts with; every preset of a gamemode shares it.
export function defaultMapPool(gamemode: Gamemode): MapPoolEntry[] {
  return mapPools[gamemode]
}
