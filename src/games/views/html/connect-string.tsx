import type { Children } from '@kitajs/html'
import type { GameNumber } from '../../../database/models/game.model'
import { IconBrandSteam, IconCheck, IconCopy, IconServer } from '../../../html/components/icons'

export async function ConnectString(props: {
  connectString?: string | undefined
  gameNumber: GameNumber
  ariaLabel?: string
  route?: 'Direct' | 'SDR' | undefined
  children: Children
}) {
  let csBtn = <></>

  if (props.connectString) {
    csBtn = (
      <button
        class="group hover:text-zinc-100"
        copy-to-clipboard={props.connectString}
        data-umami-event="copy-connect-string"
        data-umami-event-route={props.route}
        data-umami-event-game-number={props.gameNumber}
      >
        <IconCopy size={24} class="group-data-copied:hidden" />
        <IconCheck size={24} class="hidden text-green-500 group-data-copied:block" />
        <span class="sr-only group-data-copied:hidden">
          {props.route ? `Copy ${props.route} connect string` : 'Copy connect string'}
        </span>
        <span class="sr-only hidden group-data-copied:inline">Copied</span>
      </button>
    )
  }

  return (
    <div class="connect-string">
      {props.route && (
        <span
          class="shrink-0 text-zinc-400"
          title={
            props.route === 'Direct' ? 'Direct server connection' : 'Steam Datagram Relay (SDR)'
          }
          aria-hidden="true"
        >
          {props.route === 'Direct' ? <IconServer size={20} /> : <IconBrandSteam size={20} />}
        </span>
      )}
      <div class="content" aria-label={props.ariaLabel} aria-readonly>
        {props.children}
      </div>

      {csBtn}
    </div>
  )
}
