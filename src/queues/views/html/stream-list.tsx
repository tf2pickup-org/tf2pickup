import { collections } from '../../../database/collections'
import type { StreamModel } from '../../../database/models/stream.model'
import { IconEye } from '../../../html/components/icons'

const featuredCount = 3

export async function StreamList() {
  const streams = await collections.streams.find({}).sort({ viewerCount: -1 }).toArray()
  if (streams.length === 0) {
    return <div id="stream-list" class="hidden" />
  }

  const featured = streams.slice(0, featuredCount)
  const rest = streams.slice(featuredCount)

  return (
    <div class="@container flex flex-col gap-4" id="stream-list">
      <h2 class="text-2xl font-bold text-white">Now streaming</h2>
      <div class="grid grid-cols-1 gap-4 @lg:grid-cols-2 @5xl:grid-cols-4">
        {featured.map(stream => (
          <FeaturedStream {...stream} />
        ))}
        {rest.length > 0 && (
          <div class="flex flex-col gap-2">
            {rest.map(stream => (
              <CompactStream {...stream} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function FeaturedStream(props: StreamModel) {
  const thumbnail = props.thumbnailUrl.replace('{width}', '177').replace('{height}', '100')
  return (
    <a
      class="stream-link flex flex-row items-center gap-3 rounded-lg p-2.5"
      href={`https://www.twitch.tv/${props.userName}`}
      target="_blank"
      rel="noreferrer"
      data-umami-event="watch-stream"
      data-umami-event-streamer={props.userName}
    >
      <img
        src={thumbnail}
        alt="stream thumbnail"
        class="h-auto max-w-1/2 rounded-xs"
        width="177"
        height="100"
      />
      <div class="flex flex-col font-medium text-zinc-200">
        <span class="text-lg wrap-anywhere" safe>
          {props.userName}
        </span>
        <span class="flex flex-row items-end gap-1.5 text-sm">
          <IconEye size={18} />
          {props.viewerCount}
        </span>
      </div>
      <span class="tooltip" safe>
        {props.title}
      </span>
    </a>
  )
}

function CompactStream(props: StreamModel) {
  return (
    <a
      class="stream-link flex flex-row items-center justify-between gap-4 rounded-lg px-4 py-2.5"
      href={`https://www.twitch.tv/${props.userName}`}
      target="_blank"
      rel="noreferrer"
      data-umami-event="watch-stream"
      data-umami-event-streamer={props.userName}
    >
      <span class="truncate text-lg font-medium text-zinc-200" safe>
        {props.userName}
      </span>
      <span class="flex shrink-0 flex-row items-center gap-1.5 text-sm font-medium text-zinc-200">
        <IconEye size={18} />
        {props.viewerCount}
      </span>
      <span class="tooltip" safe>
        {props.title}
      </span>
    </a>
  )
}
