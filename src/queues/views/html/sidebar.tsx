import type { User } from '../../../auth/types/user'
import { IconMessageCircle, IconUserCircle, IconX } from '../../../html/components/icons'
import { Chat } from './chat'
import { OnlinePlayerCount } from './online-player-count'
import { OnlinePlayerList } from './online-player-list'

export function Sidebar(props: { user?: User | undefined; onlineCount: number }) {
  return (
    <>
      <div class="queue-sheet-scrim" data-queue-sheet-scrim aria-hidden="true"></div>
      <div
        class="queue-sidebar"
        id="queue-sheet"
        data-queue-sheet
        data-viewer={props.user?.player.steamId}
      >
        <a
          href="#queue-toolbar"
          class="sr-only focus:not-sr-only focus:mb-2 focus:self-start max-lg:hidden"
        >
          Skip to queue
        </a>
        <div class="queue-sheet-header">
          <div
            class="queue-sheet-handle lg:hidden"
            data-queue-sheet-handle
            aria-hidden="true"
          ></div>
          <div class="tab" data-tabs data-tabs-persist="queue-sidebar">
            <button class="tab-link" data-tabs-select="tab-chat">
              <IconMessageCircle size={18} />
              <span>Chat</span>
              <span class="queue-chat-count lg:hidden" data-chat-unread-count hidden></span>
            </button>

            <button class="tab-link" data-tabs-select="tab-online-player-list">
              <IconUserCircle size={18} />
              <OnlinePlayerCount count={props.onlineCount} />
            </button>
          </div>
          <button
            type="button"
            class="queue-sheet-close lg:hidden"
            data-queue-sheet-close
            aria-label="Close sheet"
          >
            <IconX size={22} />
          </button>
        </div>

        <div class="tab-content" id="tab-online-player-list">
          <div class="online-search lg:hidden">
            <input type="search" aria-label="Search online players" data-online-search hidden />
            <div class="queue-sheet-empty" data-online-empty hidden>
              <IconUserCircle size={36} />
              <strong>Nobody is online</strong>
              <span>Players appear here when they connect.</span>
            </div>
            <p class="online-no-match" data-online-no-match role="status" hidden></p>
          </div>
          <OnlinePlayerList />
        </div>

        <div class="tab-content" id="tab-chat" style="display:none">
          <Chat user={props.user} />
        </div>
      </div>
    </>
  )
}
