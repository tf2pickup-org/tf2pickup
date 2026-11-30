import { collections } from '../../../database/collections'

export function OnlinePlayerCount(props: { count: number; header?: boolean }) {
  return props.header ? (
    <span id="queue-header-online-count">{props.count}</span>
  ) : (
    <span id="online-player-count" class="whitespace-nowrap">
      Online ({props.count})
    </span>
  )
}

OnlinePlayerCount.updates = async function () {
  const count = await collections.onlinePlayers.countDocuments()
  return (
    <>
      <OnlinePlayerCount count={count} />
      <OnlinePlayerCount count={count} header />
    </>
  )
}
