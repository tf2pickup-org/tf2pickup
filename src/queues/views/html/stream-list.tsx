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
    <div class="@container flex flex-col gap-3.5" id="stream-list">
      <h2 class="text-2xl font-bold text-white">Now streaming</h2>
      <div class="grid grid-cols-1 items-start gap-4 @lg:grid-cols-2 @5xl:grid-cols-4">
        {featured.map(stream => (
          <FeaturedStream {...stream} />
        ))}
        {rest.length > 0 && (
          <div class="flex flex-col gap-[9px]">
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
      class="stream-link flex min-h-30 items-center gap-6 rounded-lg p-[9px]"
      href={`https://www.twitch.tv/${props.userName}`}
      target="_blank"
      rel="noreferrer"
      data-umami-event="watch-stream"
      data-umami-event-streamer={props.userName}
    >
      <img
        src={thumbnail}
        alt="stream thumbnail"
        class="h-auto max-w-[52%] rounded-xs"
        width="177"
        height="100"
      />
      <div class="flex flex-col gap-2 font-medium text-zinc-200">
        <span class="text-lg leading-none wrap-anywhere" safe>
          {props.userName}
        </span>
        <span class="flex flex-row items-center gap-1.5 text-sm leading-[18px]">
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
      class="stream-link flex h-[34px] items-center justify-between gap-4 rounded-lg pr-2 pl-[11px]"
      href={`https://www.twitch.tv/${props.userName}`}
      target="_blank"
      rel="noreferrer"
      data-umami-event="watch-stream"
      data-umami-event-streamer={props.userName}
    >
      <span class="truncate text-lg font-medium text-zinc-200" safe>
        {props.userName}
      </span>
      <span class="flex shrink-0 flex-row items-center gap-1 text-sm font-medium text-zinc-200">
        <IconEye size={18} />
        {props.viewerCount}
      </span>
      <span class="tooltip" safe>
        {props.title}
      </span>
    </a>
  )
}
