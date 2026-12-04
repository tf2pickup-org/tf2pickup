import { resolve } from 'node:path'
import { Footer } from '../../../html/components/footer'
import { NavigationBar } from '../../../html/components/navigation-bar'
import { Page } from '../../../html/components/page'
import { Layout } from '../../../html/layout'
import { format } from 'date-fns'
import { makeTitle } from '../../../html/make-title'
import type { SteamId64 } from '../../../shared/types/steam-id-64'
import { players } from '../..'
import { getBanExpiryDate } from '../../get-ban-expiry-date'
import { environment } from '../../../environment'
import type { RestrictionKind } from '../../restrictions/restriction-kind'
import { restrictionLabels } from './restriction-labels'

export async function AddRestrictionPage(props: { steamId: SteamId64; kind: RestrictionKind }) {
  const player = await players.bySteamId(props.steamId, ['name'])
  const labels = restrictionLabels[props.kind]
  const formId = `add-${labels.idPrefix}-form`
  const safeWebsiteName = environment.WEBSITE_NAME
  return (
    <Layout
      title={makeTitle(`${labels.verb} ${player.name}`)}
      embedStyle={resolve(
        import.meta.dirname,
        '..',
        '..',
        '..',
        'admin',
        'views',
        'html',
        'style.css',
      )}
    >
      <NavigationBar wide />
      <Page>
        <div class="page-wide max-w-[720px]!">
          <h1 class="page-title">
            {labels.verb}{' '}
            <a href={`/players/${props.steamId}`} class="hover:underline" safe>
              {player.name}
            </a>
          </h1>
          <form action="" method="post" id={formId} class="mt-8">
            <div class="admin-panel-set page-panel flex flex-col gap-6">
              <fieldset class="flex flex-col gap-3">
                <legend class="mb-3 font-semibold text-zinc-200">Length</legend>

                <label class="flex flex-row items-center gap-2">
                  <input type="radio" name="lengthSelector" value="duration" checked />
                  Duration
                </label>
                <fieldset
                  class="ml-6 flex flex-row gap-2"
                  data-toggle-disabled-form={`#${formId}`}
                  data-toggle-disabled-control="lengthSelector"
                  data-toggle-disabled-value="duration"
                >
                  <label for="duration-value" class="sr-only">
                    Duration
                  </label>
                  <input
                    type="number"
                    name="duration"
                    id="duration-value"
                    value="1"
                    min="1"
                    class="w-28"
                  />
                  <select name="durationUnits" aria-label="Duration units">
                    <option value="minutes">minutes</option>
                    <option value="hours">hours</option>
                    <option value="days">days</option>
                    <option value="weeks">weeks</option>
                    <option value="months">months</option>
                    <option value="years">years</option>
                  </select>
                </fieldset>

                <label class="flex flex-row items-center gap-2">
                  <input type="radio" name="lengthSelector" value="date" />
                  End date
                </label>
                <fieldset
                  class="ml-6"
                  disabled
                  data-toggle-disabled-form={`#${formId}`}
                  data-toggle-disabled-control="lengthSelector"
                  data-toggle-disabled-value="date"
                >
                  <label for="restriction-end-date" class="sr-only">
                    {labels.verb} end date
                  </label>
                  <input
                    type="datetime-local"
                    name="date"
                    id="restriction-end-date"
                    value={format(new Date(), `yyyy-MM-dd'T'HH:mm`)}
                  />
                </fieldset>

                <label class="flex flex-row items-center gap-2">
                  <input type="radio" name="lengthSelector" value="forever" />
                  Forever
                </label>

                <p class="text-sm text-zinc-400">
                  {labels.verb} ends at{' '}
                  <span
                    id="restriction-ends-at"
                    class="text-zinc-200"
                    hx-get="/players/ban-expiry"
                    hx-include={`#${formId}`}
                    hx-params="*"
                    hx-trigger={`change from:#${formId} delay:1s`}
                  >
                    {
                      format(
                        getBanExpiryDate({
                          lengthSelector: 'duration',
                          duration: 1,
                          durationUnits: 'minutes',
                        }),
                        'dd.MM.yyyy HH:mm',
                      ) as 'safe'
                    }
                  </span>
                </p>
              </fieldset>

              <div class="input-group items-stretch!">
                <label class="form-label" for="restriction-reason">
                  Reason
                </label>
                <input type="text" name="reason" id="restriction-reason" required />
              </div>

              {props.kind === 'ban' && (
                <label class="flex flex-row items-start gap-2">
                  <input
                    type="checkbox"
                    name="anonymous"
                    id="restriction-anonymous"
                    class="mt-1"
                    aria-labelledby="restriction-anonymous-label"
                    aria-describedby="restriction-anonymous-description"
                  />
                  <span>
                    <span id="restriction-anonymous-label" class="font-semibold text-zinc-200">
                      Anonymous
                    </span>
                    <span
                      id="restriction-anonymous-description"
                      class="block text-sm font-normal text-zinc-400"
                    >
                      The banned player will see this ban as issued by {safeWebsiteName} Staff.
                      Admins will still see who issued it.
                    </span>
                  </span>
                </label>
              )}
            </div>

            <div class="page-actions mt-6">
              <button type="submit" class="button" data-variant="accent">
                Save
              </button>
              <a href={`/players/${props.steamId}`} class="button">
                Cancel
              </a>
            </div>
          </form>
        </div>
      </Page>
      <Footer />
    </Layout>
  )
}
