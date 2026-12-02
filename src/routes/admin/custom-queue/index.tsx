import { z } from 'zod'
import { adminError } from '../../../admin/admin-error'
import { queueTemplate } from '../../../admin/queues/queue-template'
import { AddQueuePage } from '../../../admin/queues/views/html/add-queue.page'
import { mapPoolSchema } from '../../../database/models/map-pool-entry.model'
import { PlayerRole } from '../../../database/models/player.model'
import { errors } from '../../../errors'
import { queues } from '../../../queues'
import { Gamemode } from '../../../shared/types/gamemode'
import { routes } from '../../../utils/routes'

const addQueueFields = {
  gamemode: z.enum(Gamemode),
  launchMode: z.enum(['auto', 'captain']).default('auto'),
  // empty, "preset:<slug>" or "queue:<slug>"
  template: z
    .string()
    .regex(/^(?:|(?:preset|queue):[a-z0-9]+(?:-[a-z0-9]+)*)$/, 'invalid template'),
  shownTemplate: z.string().optional(),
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
            gamemode: addQueueFields.gamemode.optional().catch(undefined),
            launchMode: addQueueFields.launchMode.catch('auto'),
            template: addQueueFields.template.optional(),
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
            template: addQueueFields.template.default(''),
            enable: z.literal('1').optional(),
          }),
        },
      },
      async (request, reply) => {
        const { body } = request
        const actor = request.user!.player.steamId
        try {
          const template = await queueTemplate(body.template)
          if (template.gamemode && template.gamemode !== body.gamemode) {
            throw errors.badRequest(`the template is not a ${body.gamemode} queue`)
          }
          if (body.enable && !mapPoolSchema.safeParse(template.maps).success) {
            throw errors.badRequest('a queue needs at least 3 maps in its map pool to be enabled')
          }
          const queue = await queues.create(
            {
              ...template.settings,
              gamemode: body.gamemode,
              launchMode: body.launchMode,
              slug: body.slug,
              name: body.name,
              requireVerification: body.requireVerification,
              skillThreshold: body.skillThresholdEnabled ? (body.skillThreshold ?? 0) : null,
            },
            template.maps,
            actor,
          )
          request.flash('success', `Queue ${queue.slug} added`)
          // an empty queue needs maps before anything else
          const settingsUrl = `/admin/queues/${queue.slug}${queue.maps.length ? '' : '/maps'}`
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
            template: body.template,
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
