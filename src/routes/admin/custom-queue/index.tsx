import { z } from 'zod'
import { adminError } from '../../../admin/admin-error'
import { AddQueuePage } from '../../../admin/queues/views/html/add-queue.page'
import { gamemodeConfigs } from '../../../gamemodes/configs'
import { PlayerRole } from '../../../database/models/player.model'
import { queues } from '../../../queues'
import { defaultMapPool } from '../../../queues/default-map-pool'
import { Gamemode } from '../../../shared/types/gamemode'
import { routes } from '../../../utils/routes'

const addQueueFields = {
  gamemode: z.enum(Gamemode),
  launchMode: z.enum(['auto', 'captain']).default('auto'),
  name: z.string(),
  slug: z.string(),
  requireVerification: z.coerce.boolean().default(false),
  skillThresholdEnabled: z.literal('enabled').optional(),
  skillThreshold: z.coerce.number().optional(),
}

// eslint-disable-next-line @typescript-eslint/require-await
export default routes(async app => {
  const config = { authorize: [PlayerRole.admin] }

  app
    .get(
      '/',
      {
        config,
        schema: {
          querystring: z.object({
            ...addQueueFields,
            gamemode: addQueueFields.gamemode.optional(),
            name: z.string().optional(),
            slug: z.string().optional(),
          }),
        },
      },
      async (request, reply) => {
        const { query } = request
        await reply.status(200).html(
          AddQueuePage({
            ...query,
            skillThreshold: query.skillThresholdEnabled ? (query.skillThreshold ?? 0) : null,
          }),
        )
      },
    )
    .post(
      '/',
      {
        config,
        schema: {
          body: z.object({
            ...addQueueFields,
            enable: z.literal('1').optional(),
          }),
        },
      },
      async (request, reply) => {
        const { body } = request
        const actor = request.user!.player.steamId
        try {
          const queue = await queues.create(
            {
              gamemode: body.gamemode,
              launchMode: body.launchMode,
              slug: body.slug,
              name: body.name,
              requireVerification: body.requireVerification,
              skillThreshold:
                body.skillThresholdEnabled && gamemodeConfigs[body.gamemode].autoBalance
                  ? (body.skillThreshold ?? 0)
                  : null,
            },
            defaultMapPool(body.gamemode),
            actor,
          )
          request.flash('success', `Queue ${queue.slug} added`)
          const settingsUrl = `/admin/queues/${queue.slug}`
          if (body.enable) {
            try {
              await queues.enable(queue._id, actor)
              request.flash('success', `Queue ${queue.slug} enabled`)
            } catch (error) {
              request.flash('error', adminError(error))
            }
          }
          await reply.redirect(settingsUrl)
        } catch (error) {
          request.flash('error', adminError(error))
          const values = new URLSearchParams({
            gamemode: body.gamemode,
            launchMode: body.launchMode,
            name: body.name,
            slug: body.slug,
          })
          if (body.requireVerification) values.set('requireVerification', 'on')
          if (body.skillThresholdEnabled) {
            values.set('skillThresholdEnabled', 'enabled')
            values.set('skillThreshold', String(body.skillThreshold ?? 0))
          }
          await reply.redirect(`/admin/custom-queue?${values}`)
        }
      },
    )
})
