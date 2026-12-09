import { afterEach, describe, expect, it, vi } from 'vitest'
import { milliseconds } from 'date-fns'
import { buildSnapshot } from './build-snapshot'
import { configuration } from '../configuration'

vi.mock('../environment', () => ({
  environment: {
    QUEUE_CONFIG: '6v6',
    DISCORD_BOT_TOKEN: 'token',
    SERVEME_TF_API_KEY: undefined,
    TF2_QUICK_SERVER_CLIENT_ID: 'id',
    TF2_QUICK_SERVER_CLIENT_SECRET: 'secret',
    TWITCH_CLIENT_ID: undefined,
    TWITCH_CLIENT_SECRET: undefined,
    LOGS_TF_API_KEY: 'logs',
    UMAMI_WEBSITE_ID: undefined,
  },
}))

vi.mock('../version', () => ({ version: '1.2.3' }))

vi.mock('./instance-id', () => ({ instanceId: 'deadbeef' }))

vi.mock('../configuration', () => ({
  configuration: { get: vi.fn(), getDefault: vi.fn() },
}))

vi.mock('../database/collections', () => ({
  collections: {
    announcements: { countDocuments: vi.fn().mockResolvedValue(1) },
    players: { estimatedDocumentCount: vi.fn().mockResolvedValue(120) },
    staticGameServers: { countDocuments: vi.fn().mockResolvedValue(3) },
    games: { estimatedDocumentCount: vi.fn().mockResolvedValue(5000) },
  },
}))

vi.mock('../queues', () => ({
  queues: {
    getDefault: vi.fn().mockResolvedValue({
      gamemode: '6v6',
      skillThreshold: null,
      requireVerification: false,
      mapCooldown: 2,
      maps: [{ name: 'cp_process_f12' }, { name: 'cp_gullywash_f9' }],
    }),
    list: vi.fn().mockResolvedValue([
      {
        slug: 'auto-6v6',
        name: '6v6',
        gamemode: '6v6',
        launchMode: 'auto',
        enabled: true,
        skillThreshold: null,
        requireVerification: false,
      },
      {
        slug: 'secret-slug',
        name: 'Secret name',
        gamemode: 'ultiduo',
        launchMode: 'auto',
        enabled: false,
        skillThreshold: 2,
        requireVerification: true,
      },
      {
        slug: 'captains',
        name: 'Captains',
        gamemode: '6v6',
        launchMode: 'captain',
        enabled: false,
        skillThreshold: null,
        requireVerification: false,
        draftStartDelay: 10000,
      },
    ]),
  },
}))

vi.mock('../statistics/get-played-maps-count', () => ({
  getPlayedMapsCount: vi.fn().mockResolvedValue([
    { mapName: 'process', count: 120 },
    { mapName: 'gullywash', count: 80 },
    { mapName: undefined, count: 5 },
  ]),
}))

vi.mock('./get-usage-counters', () => ({
  getUsageCounters: vi.fn().mockResolvedValue({
    skillSuggestionsApplied30d: 12,
    adminSkillChanges30d: 30,
    eloPageRenders30d: 7,
    games30d: 200,
    gameReinitializations30d: 4,
    gameServerReassignments30d: 2,
    gamesForceEnded30d: 3,
  }),
}))

vi.mock('./is-documents-customized', () => ({
  isDocumentsCustomized: vi.fn().mockResolvedValue(true),
}))

const values: Record<string, unknown> = {
  'games.skill_suggestions': true,
  'games.skill_step': 1,
  'games.logs_tf_upload_method': 'backend',
  'games.hide_server_info_from_spectators': 'auto',
  'games.voice_server_type': 'mumble',
  'games.voice_server.mumble.player_verification': true,
  'games.auto_force_end_threshold': 4,
  'players.etf2l_account_required': false,
  'players.etf2l_ban_sync': false,
  'players.minimum_in_game_hours': 0,
  'serveme_tf.preferred_region': 'eu',
  'games.cooldown_levels': [{ level: 0, banLengthMs: 1 }],
  'games.cooldown_decay_period': milliseconds({ months: 1 }),
  'games.default_player_skill': { '6v6': { soldier: 5 } },
  'games.execute_extra_commands': [],
}

const defaults: Record<string, unknown> = {
  'games.cooldown_levels': [{ level: 0, banLengthMs: 1 }],
  'games.default_player_skill': { '6v6': { soldier: 1 } },
}

vi.mocked(configuration.get).mockImplementation((key: string) =>
  Promise.resolve(values[key] as never),
)
vi.mocked(configuration.getDefault).mockImplementation((key: string) => defaults[key] as never)

afterEach(() => vi.clearAllMocks())

describe('buildSnapshot', () => {
  it('includes anonymous identity and version', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.instanceId).toBe('deadbeef')
    expect(snapshot.version).toBe('1.2.3')
    expect(snapshot.queueConfig).toBe('6v6')
  })

  it('reports allow-listed configuration values', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.features['games.skill_suggestions']).toBe(true)
    expect(snapshot.features['games.voice_server_type']).toBe('mumble')
    expect(snapshot.features['games.voice_server.mumble.player_verification']).toBe(true)
    expect(snapshot.features['queue.player_skill_threshold']).toBeNull()
    expect(snapshot.features['serveme_tf.preferred_region']).toBe('eu')
  })

  it.each([false, true])('reports ETF2L ban sync as %s under Players', async enabled => {
    values['players.etf2l_ban_sync'] = enabled
    const snapshot = await buildSnapshot()
    expect(snapshot.features['players.etf2l_ban_sync']).toBe(enabled)
    expect(snapshot.meta.features).toContainEqual({
      key: 'players.etf2l_ban_sync',
      label: 'Sync ETF2L.org bans',
      group: 'Players',
    })
  })

  it.each([false, true])('reports cooldown decay as %s', async enabled => {
    values['games.cooldown_decay_period'] = enabled ? milliseconds({ months: 1 }) : 0
    const snapshot = await buildSnapshot()
    expect(snapshot.features['games.cooldown_decay_enabled']).toBe(enabled)
    expect(snapshot.meta.features).toContainEqual({
      key: 'games.cooldown_decay_enabled',
      label: 'Cooldown level decay',
      group: 'Games',
    })
  })

  it('derives integration flags from env presence', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.integrations).toEqual({
      discord: true,
      serveme: false,
      tf2QuickServer: true,
      twitch: false,
      logsTf: true,
      umami: false,
    })
  })

  it('derives state and customization signals', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.features['announcements.active']).toBe(true)
    expect(snapshot.features['players.registered_bucket']).toBe('50-199')
    expect(snapshot.features['documents.customized']).toBe(true)
    expect(snapshot.features['games.cooldown_levels.customized']).toBe(false)
    expect(snapshot.features['games.default_player_skill.customized']).toBe(true)
    expect(snapshot.features['games.execute_extra_commands.set']).toBe(false)
  })

  it('reports usage counters', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.usage).toEqual({
      skillSuggestionsApplied30d: 12,
      adminSkillChanges30d: 30,
      eloPageRenders30d: 7,
      games30d: 200,
      gameReinitializations30d: 4,
      gameServerReassignments30d: 2,
      gamesForceEnded30d: 3,
      gamesLaunchedLifetime: 5000,
      staticGameServers: 3,
    })
  })

  it('reports played maps and the configured pool, dropping blank map names', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.maps).toEqual({ process: 120, gullywash: 80 })
    expect(snapshot.mapPool).toEqual(['cp_process_f12', 'cp_gullywash_f9'])
  })

  it('ships display metadata for every reported key', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.meta.features).toContainEqual({
      key: 'games.skill_suggestions',
      label: 'Skill suggestions',
      group: 'Games',
    })
    expect(snapshot.meta.integrations).toContainEqual({ key: 'discord', label: 'Discord' })
    expect(snapshot.meta.usage).toContainEqual({
      key: 'skillSuggestionsApplied30d',
      label: 'Skill suggestions applied (30d)',
    })
    expect(snapshot.meta.features.map(entry => entry.key)).toEqual(Object.keys(snapshot.features))
  })

  it('reports every queue without its slug or name', async () => {
    const snapshot = await buildSnapshot()
    expect(snapshot.features['queues.enabled_count']).toBe(1)
    expect(snapshot.queues).toEqual([
      {
        gamemode: '6v6',
        launchMode: 'auto',
        enabled: true,
        hasSkillThreshold: false,
        requireVerification: false,
      },
      {
        gamemode: 'ultiduo',
        launchMode: 'auto',
        enabled: false,
        hasSkillThreshold: true,
        requireVerification: true,
      },
      {
        gamemode: '6v6',
        launchMode: 'captain',
        enabled: false,
        hasSkillThreshold: false,
        requireVerification: false,
        draftStartDelay: 10000,
      },
    ])
    expect(JSON.stringify(snapshot)).not.toMatch(/secret/i)
  })
})
