import { gamemodeConfigs } from '../../../../gamemodes/configs'
import { Switch } from '../../../../html/components/switch'
import { defaultMapPool } from '../../../../queues/default-map-pool'
import { Gamemode } from '../../../../shared/types/gamemode'
import { Admin } from '../../../views/html/admin'
import { SettingCard } from '../../../views/html/setting-card'
import { SettingRow } from '../../../views/html/setting-row'

export interface AddQueueValues {
  gamemode?: Gamemode | undefined
  launchMode?: 'auto' | 'captain' | undefined
  name?: string | undefined
  slug?: string | undefined
  requireVerification?: boolean | undefined
  skillThreshold?: number | null | undefined
}

// Picking another format renders the form again, keeping what was typed in. Until then, the form
// can't be submitted with the previous format's controls.
const refresh = {
  'hx-get': '/admin/custom-queue',
  'hx-include': '#add-queue-form',
  'hx-disabled-elt': '#add-queue-form [type=submit]',
  'hx-target': '#add-queue-form',
  'hx-select': '#add-queue-form',
  'hx-swap': 'outerHTML',
  'hx-trigger': 'change',
}

export function AddQueuePage(values: AddQueueValues) {
  const gamemode = values.gamemode ?? Gamemode.sixes
  const launchMode =
    values.launchMode === 'captain' && gamemodeConfigs[gamemode].captainRoles ? 'captain' : 'auto'
  const form = {
    gamemode,
    launchMode,
    name: values.name ?? '',
    slug: values.slug ?? '',
    requireVerification: values.requireVerification ?? false,
    skillThreshold: values.skillThreshold ?? null,
  }
  const showsThreshold = launchMode === 'auto' && gamemodeConfigs[gamemode].autoBalance

  return (
    <Admin activePage="queues">
      <div class="mb-4 flex flex-col gap-1">
        <p class="text-sm text-zinc-400">
          <a href="/admin/queues" class="underline">
            Queues
          </a>{' '}
          / Add custom queue
        </p>
        <h2 class="text-xl font-bold text-white">Add custom queue</h2>
        <p class="text-sm text-zinc-400">
          Use this only when none of the presets fits. Gamemode, launch mode and slug can't be
          changed later.
        </p>
      </div>

      <form
        id="add-queue-form"
        method="post"
        action="/admin/custom-queue"
        class="flex flex-col gap-4"
      >
        <SettingCard title="Format">
          <SettingRow
            label="Gamemode"
            description="Decides the classes, the team size and whether teams are skill-balanced."
          >
            <div class="admin-queue-choices" role="radiogroup" aria-label="Gamemode">
              {Object.values(Gamemode).map(gamemode => (
                <label class="admin-queue-choice">
                  <input
                    type="radio"
                    id={`gamemode-${gamemode}`}
                    name="gamemode"
                    value={gamemode}
                    checked={gamemode === form.gamemode}
                    {...refresh}
                  />
                  <b>{gamemode}</b>
                  <span>
                    {gamemodeConfigs[gamemode].autoBalance ? 'skill-balanced' : 'team pick'}
                  </span>
                </label>
              ))}
            </div>
          </SettingRow>

          <SettingRow
            label="Launch mode"
            description="Captain mode drafts the teams; only gamemodes with captain roles have it."
          >
            <div class="admin-queue-segments" role="radiogroup" aria-label="Launch mode">
              {(['auto', 'captain'] as const).map(launchMode => (
                <label>
                  <input
                    type="radio"
                    id={`launch-mode-${launchMode}`}
                    name="launchMode"
                    value={launchMode}
                    checked={launchMode === form.launchMode}
                    disabled={
                      launchMode === 'captain' && !gamemodeConfigs[form.gamemode].captainRoles
                    }
                    {...refresh}
                  />
                  <span>{launchMode === 'auto' ? 'Auto' : 'Captain'}</span>
                </label>
              ))}
            </div>
          </SettingRow>

          <SettingRow
            label="Base map pool"
            description="The default maps of this gamemode, with their server configs. Change them on the queue's Maps tab once it's created."
          >
            <ul class="admin-queue-map-pool" aria-label="Base map pool">
              {defaultMapPool(form.gamemode).map(({ name, execConfig }) => (
                <li>
                  <span safe>{name}</span>
                  <span class="text-zinc-400" safe>
                    {execConfig ?? 'no config'}
                  </span>
                </li>
              ))}
            </ul>
          </SettingRow>
        </SettingCard>

        <SettingCard title="Basics">
          <SettingRow
            label="Name"
            for="name"
            description="Shown in the queue switcher and the page title."
          >
            <input type="text" id="name" name="name" value={form.name} required />
          </SettingRow>
          <SettingRow
            label="Slug"
            for="slug"
            description="The queue's address: /q/<slug>. Generated from the name."
          >
            <input
              type="text"
              id="slug"
              name="slug"
              value={form.slug}
              required
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              data-slug-from="name"
            />
            <p class="text-xs text-zinc-400">
              Lowercase letters, digits and dashes. Preset slugs are reserved.
            </p>
          </SettingRow>
        </SettingCard>

        <SettingCard title="Who can join">
          <SettingRow
            label="Require player verification"
            for="requireVerification"
            description="Players must be manually verified by an admin before they can join this queue."
          >
            <div class="flex justify-end">
              <Switch
                id="requireVerification"
                name="requireVerification"
                checked={form.requireVerification}
              />
            </div>
          </SettingRow>

          {showsThreshold && (
            <SettingRow
              label="Player skill threshold"
              for="skillThresholdEnabled"
              description="Players will be able to join this queue only on classes that meet the given criteria."
            >
              <div class="flex flex-row items-center gap-2">
                <input
                  type="checkbox"
                  id="skillThresholdEnabled"
                  name="skillThresholdEnabled"
                  value="enabled"
                  checked={form.skillThreshold !== null}
                />
                <label for="skillThreshold" class="sr-only">
                  Player skill threshold value
                </label>
                <input
                  type="number"
                  id="skillThreshold"
                  name="skillThreshold"
                  step="any"
                  class="min-w-0 flex-1"
                  value={form.skillThreshold?.toString()}
                  disabled={form.skillThreshold === null}
                  data-toggle-disabled-form="#add-queue-form"
                  data-toggle-disabled-control="skillThresholdEnabled"
                  data-toggle-disabled-checked="true"
                />
              </div>
            </SettingRow>
          )}
          {!showsThreshold && form.skillThreshold !== null && (
            <>
              <input type="hidden" name="skillThresholdEnabled" value="enabled" />
              <input type="hidden" name="skillThreshold" value={form.skillThreshold.toString()} />
            </>
          )}
        </SettingCard>

        <div class="admin-queue-add-actions">
          <a href="/admin/queues" class="button" data-variant="darker" data-size="dense">
            Cancel
          </a>
          <button type="submit" class="button" data-size="dense">
            Create queue
          </button>
          <button
            type="submit"
            name="enable"
            value="1"
            class="button"
            data-variant="accent"
            data-size="dense"
            data-umami-event="create-and-enable-queue"
          >
            Create and enable
          </button>
        </div>
      </form>
    </Admin>
  )
}
