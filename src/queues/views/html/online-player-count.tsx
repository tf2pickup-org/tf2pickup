import { collections } from '../../../database/collections'

export async function OnlinePlayerCount(props: { header?: boolean } = {}) {
  const count = await collections.onlinePlayers.countDocuments()
  return props.header ? headerCount(count) : tabCount(count)
}

OnlinePlayerCount.updates = async function () {
  const count = await collections.onlinePlayers.countDocuments()
  return (
    <>
      {tabCount(count)}
      {headerCount(count)}
    </>
  )
}

function headerCount(count: number) {
  return <span id="queue-header-online-count">{count}</span>
}

function tabCount(count: number) {
  return (
    <span id="online-player-count" class="whitespace-nowrap">
      Online ({count})
    </span>
  )
}
