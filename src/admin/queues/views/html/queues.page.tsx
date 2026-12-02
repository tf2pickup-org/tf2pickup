import type { Children } from '@kitajs/html'
import { collections } from '../../../../database/collections'
import type { QueueModel } from '../../../../database/models/queue.model'
import { QueueState } from '../../../../database/models/queue-state.model'
import { gamemodeConfigs } from '../../../../gamemodes/configs'
import { IconPlus } from '../../../../html/components/icons'
import { Switch } from '../../../../html/components/switch'
import { queues } from '../../../../queues'
import { queuePresets } from '../../../../queues/presets'
import { Admin } from '../../../views/html/admin'
import { configuration } from '../../../../configuration'
import { durationUnit } from '../../../games/duration-unit'
import { DurationInput } from '../../../views/html/duration-input'
import { SaveBar } from '../../../views/html/save-bar'
import { SettingCard } from '../../../views/html/setting-card'
import { SettingRow } from '../../../views/html/setting-row'

// confirmDisable is a queue whose players the admin must agree to remove before it's disabled
export async function QueuesPage(props: { confirmDisable?: string | undefined } = {}) {
  return (
    <Admin activePage="queues">
      <QueueList confirmDisable={props.confirmDisable} />

      <form method="post" action="/admin/all-queues" class="mt-6" data-save-bar>
        <SettingCard
          title="All queues"
          description="Applies to every queue. Anything specific to one queue is on that queue's page."
        >
          <SettingRow
            label="Pre-ready-up duration"
            for="preReadyUpTimeout"
            configKey="queue.pre_ready_up_timeout"
            defaultLabel={durationUnit.label(
              configuration.getDefault('queue.pre_ready_up_timeout'),
            )}
            description="How long a player's pre-ready lasts. Pre-readied players are readied up automatically when the queue fills."
          >
            <DurationInput
              id="preReadyUpTimeout"
              name="preReadyUpTimeout"
              valueMs={await configuration.get('queue.pre_ready_up_timeout')}
              units={['seconds', 'minutes']}
              min={1}
            />
          </SettingRow>
        </SettingCard>
        <SaveBar />
      </form>
    </Admin>
  )
}

// Not set on #queue-list itself: its links would inherit it.
const swapList = {
  'hx-target': '#queue-list',
  'hx-select': '#queue-list',
  'hx-swap': 'outerHTML',
  'hx-select-oob': '#flash-messages',
}

interface TileState {
  current: number
  required: number
  removing: number
  confirmDisable: boolean
  launching: boolean
  isDefault: boolean
  isLastEnabled: boolean
}

// Swapped as a whole after every change, so the switcher card follows the tiles.
async function QueueList(props: { confirmDisable: string | undefined }) {
  const all = await queues.list()
  const enabled = all.filter(queue => queue.enabled)
  const launching = new Set(
    (
      await collections.queueState
        .find({ state: QueueState.launching }, { projection: { queue: 1 } })
        .toArray()
    ).map(({ queue }) => queue.toString()),
  )
  const states = new Map<QueueModel, TileState>(
    await Promise.all(
      all.map(async queue => {
        const { current, required } = queue.enabled
          ? await queues.playerCounts(queue)
          : { current: 0, required: 0 }
        // an auto queue removes exactly the players it counts
        const removing =
          !queue.enabled || queue.launchMode === 'auto'
            ? current
            : await queues.playersToRemove(queue)
        return [
          queue,
          {
            current,
            required,
            removing,
            confirmDisable: queue.enabled && queue.slug === props.confirmDisable,
            launching: launching.has(queue._id.toString()),
            isDefault: queue === enabled[0],
            isLastEnabled: queue.enabled && enabled.length === 1,
          },
        ] as const
      }),
    ),
  )

  const bySlug = new Map(all.map(queue => [queue.slug, queue]))
  const groups = Map.groupBy(queuePresets, ({ group }) => group)
  const custom = all.filter(queue => !queues.presetOf(queue))

  return (
    <div id="queue-list" class="flex flex-col gap-6">
      <p class="-mt-2 text-sm text-zinc-400" safe>
        {`${enabled.length} enabled`}
      </p>
      <QueueOrder all={all} enabled={enabled} />

      {[...groups].map(([group, presets]) => {
        const tiles = presets.flatMap(({ slug }) => {
          const queue = bySlug.get(slug)
          return queue && queues.presetOf(queue) ? [queue] : []
        })
        return (
          <QueueGroup
            title={group}
            count={`${tiles.filter(queue => queue.enabled).length} of ${tiles.length} enabled`}
            columns={presets.length}
          >
            {tiles.map(queue => (
              <QueueTile queue={queue} {...states.get(queue)!} />
            ))}
          </QueueGroup>
        )
      })}

      <QueueGroup title="Custom queues" count={String(custom.length)} columns={4}>
        {custom.map(queue => (
          <QueueTile queue={queue} {...states.get(queue)!} />
        ))}
        <a
          href="/admin/custom-queue"
          class="admin-queue-add-tile"
          data-umami-event="add-custom-queue"
        >
          <IconPlus size={26} />
          <span>Add custom queue</span>
          <small>Only if no preset fits.</small>
        </a>
      </QueueGroup>
    </div>
  )
}

function QueueOrder(props: { all: QueueModel[]; enabled: QueueModel[] }) {
  return (
    <SettingCard
      title="Queue switcher"
      description="Enabled queues, in the order players see them. The first one is the default, served on the front page. Drag a queue, or focus it and use the arrow keys, to reorder."
    >
      <form id="queue-order" method="post" action="/admin/all-queues/order" {...swapList}></form>
      <ol class="admin-queue-order" data-queue-order="queue-order" aria-label="Queue order">
        {props.enabled.map((queue, i) => (
          <li
            id={`queue-order-${queue.slug}`}
            class="admin-queue-order-item"
            tabindex="0"
            aria-label={`Queue order ${queue.slug}`}
            aria-description="Use the left and right arrow keys to move it"
          >
            <span class="admin-queue-drag-handle" data-drag-handle aria-hidden="true">
              ⠿
            </span>
            <span safe>{queue.name}</span>
            {i === 0 && (
              <span class="admin-queue-tag" data-variant="default">
                Default
              </span>
            )}
            <input type="hidden" form="queue-order" name="order[]" value={queue.slug} />
          </li>
        ))}
      </ol>
      {/* disabled queues keep their order, after the enabled ones */}
      {props.all
        .filter(queue => !queue.enabled)
        .map(queue => (
          <input type="hidden" form="queue-order" name="order[]" value={queue.slug} />
        ))}
      {props.enabled.length < 2 && (
        <p class="setting-card-description pb-4">
          Only one queue is enabled, so the queue page shows no switcher.
        </p>
      )}
    </SettingCard>
  )
}

function QueueGroup(props: { title: string; count: string; columns: number; children: Children }) {
  return (
    <section class="flex flex-col gap-3" aria-label={props.title}>
      <div class="flex flex-row items-baseline gap-3">
        <h3 class="admin-queue-group-title" safe>
          {props.title}
        </h3>
        <span class="text-sm text-zinc-500" safe>
          {props.count}
        </span>
      </div>
      <div class="admin-queue-grid" data-columns={props.columns}>
        {props.children}
      </div>
    </section>
  )
}

function QueueTile(props: { queue: QueueModel } & TileState) {
  const { queue } = props
  const preset = queues.presetOf(queue)
  const changes = queues.presetChanges(queue)
  const lockReason = !queue.enabled
    ? undefined
    : props.launching
      ? 'The queue is launching a game'
      : props.isLastEnabled
        ? 'At least one queue must stay enabled'
        : undefined
  const players = props.removing === 1 ? '1 player is' : `${props.removing} players are`
  const disableMessage = `Disable ${queue.name}? ${players} in this queue. Disabling it removes them from the queue; they can join another one.`
  const confirmed = JSON.stringify({ confirmedPlayers: props.removing })
  const settingsUrl = `/admin/queues/${queue.slug}`
  const launchMode = queue.launchMode === 'auto' ? 'Auto' : 'Captain'
  const noConfigs = queue.maps.length > 0 && queue.maps.every(({ execConfig }) => !execConfig)

  return (
    <article
      class="admin-queue-tile"
      data-enabled={queue.enabled ? '' : undefined}
      aria-label={`Queue ${queue.slug}`}
    >
      <div class="flex flex-row items-start gap-3">
        <div class="min-w-0 flex-1">
          <div class="admin-queue-tile-eyebrow">
            {!preset && <span class="admin-queue-tag">Custom</span>}
            <span safe>{preset?.eyebrow ?? `${queue.gamemode} · ${launchMode}`}</span>
          </div>
          <a href={settingsUrl} class="admin-queue-tile-name" safe>
            {queue.name}
          </a>
        </div>
        <span class="mt-1" title={lockReason}>
          <Switch
            id={`queue-${queue.slug}-enabled`}
            role="switch"
            aria-label={`Queue ${queue.slug} enabled`}
            checked={queue.enabled}
            disabled={!!lockReason}
            hx-post={`/admin/queues/${queue.slug}/${queue.enabled ? 'disable' : 'enable'}`}
            hx-trigger="change"
            {...swapList}
            {...(queue.enabled && props.removing > 0
              ? { 'data-confirm-change': disableMessage, 'hx-vals': confirmed }
              : {})}
            data-umami-event="toggle-queue"
          />
        </span>
      </div>
      {!!preset && (
        <p class="admin-queue-tile-description" safe>
          {preset.description}
        </p>
      )}
      <dl class="admin-queue-tile-options">
        <dt>Require player verification</dt>
        <dd data-modified={changes.includes('requireVerification') ? '' : undefined}>
          {queue.requireVerification ? 'On' : 'Off'}
        </dd>
        {queue.launchMode === 'auto' && gamemodeConfigs[queue.gamemode].autoBalance && (
          <>
            <dt>Player skill threshold</dt>
            <dd data-modified={changes.includes('skillThreshold') ? '' : undefined} safe>
              {queue.skillThreshold === null ? 'Off' : String(queue.skillThreshold)}
            </dd>
          </>
        )}
        {queue.launchMode === 'captain' && (
          <>
            <dt>Pick timeout</dt>
            <dd safe>{durationUnit.label(queue.pickTimeout)}</dd>
          </>
        )}
        <dt>Maps</dt>
        <dd
          data-modified={changes.includes('maps') ? '' : undefined}
          safe
        >{`${queue.maps.length}${noConfigs ? ' · no configs' : ''}`}</dd>
      </dl>
      {props.confirmDisable && (
        <div
          class="admin-queue-tile-confirm"
          role="alertdialog"
          aria-label={`Confirm disabling queue ${queue.slug}`}
        >
          <p safe>{disableMessage}</p>
          <div class="flex flex-row gap-2">
            <button
              type="button"
              class="button"
              data-variant="accent"
              data-size="dense"
              hx-post={`/admin/queues/${queue.slug}/disable`}
              hx-vals={confirmed}
              {...swapList}
            >
              Disable
            </button>
            <button
              type="button"
              class="button"
              data-variant="darker"
              data-size="dense"
              hx-get="/admin/queues"
              {...swapList}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {queue.enabled && props.isLastEnabled && (
        <p class="text-alert text-xs">At least one queue must stay enabled</p>
      )}
      <div class="admin-queue-tile-footer">
        {queue.enabled && (
          <span class="admin-queue-tile-count" safe>
            {`${props.current}/${props.required} in queue`}
          </span>
        )}
        {props.launching && (
          <span class="admin-queue-tag" data-variant="warn">
            Launching
          </span>
        )}
        {props.isDefault && (
          <span class="admin-queue-tag" data-variant="default">
            Default
          </span>
        )}
        {changes.length > 0 && (
          <span class="admin-queue-tag" data-variant="modified">
            Modified
          </span>
        )}
        {!queue.enabled && <span>Disabled</span>}
      </div>
    </article>
  )
}
