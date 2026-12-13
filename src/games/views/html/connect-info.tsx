import { Html } from '@kitajs/html'
import { GameState, type GameModel } from '../../../database/models/game.model'
import { players } from '../../../players'
import type { SteamId64 } from '../../../shared/types/steam-id-64'
import { shouldHideServerInfo } from '../../should-hide-server-info'
import { ConnectString } from './connect-string'
import { JoinGameButton } from './join-game-button'
import { JoinVoiceButton } from './join-voice-button'
import { isRunning } from '../../lifecycle/is-running'

interface ConnectInfoProps {
  game: Pick<
    GameModel,
    | 'number'
    | 'state'
    | 'slots'
    | 'connectString'
    | 'stvConnectString'
    | 'sdrConnectString'
    | 'sdrStvConnectString'
    | 'gameServer'
  >
  actor: SteamId64 | undefined
}

export function ConnectInfo(props: ConnectInfoProps) {
  const connectInfoVisible = isRunning(props.game)

  let connectInfo = <></>
  if (connectInfoVisible) {
    connectInfo = (
      <>
        <UserConnectString game={props.game} actor={props.actor} />
        <JoinGameButton game={props.game} actor={props.actor} />
        <JoinVoiceButton game={props.game} actor={props.actor} />
      </>
    )
  }

  return (
    <div id={`game-${props.game.number}-connect-info`} class="flex flex-col gap-2">
      {connectInfo}
    </div>
  )
}

async function UserConnectString(props: ConnectInfoProps) {
  let sdrConnectString: string | undefined
  let connectString: string | undefined
  let content: string | JSX.Element

  switch (props.game.state) {
    case GameState.created:
      content = <i>waiting for server...</i>
      break
    case GameState.configuring:
      content = <i>configuring server...</i>
      break
    default:
      if (actorInGame(props.game, props.actor)) {
        sdrConnectString = props.game.sdrConnectString
        connectString = props.game.connectString ?? ''
        content = Html.escapeHtml(connectString)
      } else if (
        (await shouldHideServerInfo(props.game)) &&
        !(await players.isAdmin(props.actor))
      ) {
        content = <i>hidden</i>
      } else {
        sdrConnectString = props.game.sdrStvConnectString
        connectString = props.game.stvConnectString ?? ''
        content = Html.escapeHtml(connectString)
      }
  }

  return (
    <>
      <ConnectString
        route={sdrConnectString ? 'Direct' : undefined}
        gameNumber={props.game.number}
        connectString={connectString}
        ariaLabel="Connect string"
      >
        {content}
      </ConnectString>
      {sdrConnectString !== undefined && (
        <ConnectString
          route="SDR"
          gameNumber={props.game.number}
          connectString={sdrConnectString}
          ariaLabel="SDR connect string"
        >
          {Html.escapeHtml(sdrConnectString)}
        </ConnectString>
      )}
    </>
  )
}

function actorInGame(game: Pick<GameModel, 'slots'>, actor?: SteamId64) {
  if (!actor) {
    return false
  }

  return game.slots.some(slot => slot.player === actor)
}
