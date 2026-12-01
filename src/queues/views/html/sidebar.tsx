import type { User } from '../../../auth/types/user'
import { IconMessageCircle, IconUserCircle, IconX } from '../../../html/components/icons'
import { Chat } from './chat'
import { OnlinePlayerCount } from './online-player-count'
import { OnlinePlayerList } from './online-player-list'
import { chatMarkup } from './chat-markup'

export function Sidebar(props: { user?: User | undefined; onlineCount: number }) {
  return (
    <>
      <div class="queue-sheet-scrim" {...{ [chatMarkup.scrimAttr]: true }} aria-hidden="true"></div>
      <div
        class="queue-sidebar"
        id={chatMarkup.sheetId}
        {...{
          [chatMarkup.sheetAttr]: true,
          [chatMarkup.viewerAttr]: props.user?.player.steamId,
        }}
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
            {...{ [chatMarkup.handleAttr]: true }}
            aria-hidden="true"
          ></div>
          <div class="tab" data-tabs data-tabs-persist="queue-sidebar">
            <button class="tab-link" data-tabs-select={chatMarkup.chatTabId}>
              <IconMessageCircle size={18} />
              <span>Chat</span>
              <span
                class="queue-chat-count lg:hidden"
                {...{ [chatMarkup.unreadCountAttr]: true }}
                hidden
              ></span>
            </button>

            <button class="tab-link" data-tabs-select={chatMarkup.onlineTabId}>
              <IconUserCircle size={18} />
              <OnlinePlayerCount count={props.onlineCount} />
            </button>
          </div>
          <button
            type="button"
            class="queue-sheet-close lg:hidden"
            {...{ [chatMarkup.closeAttr]: true }}
            aria-label="Close sheet"
          >
            <IconX size={22} />
          </button>
        </div>

        <div class="tab-content" id={chatMarkup.onlineTabId}>
          <div class="online-search lg:hidden">
            <input
              type="search"
              aria-label="Search online players"
              {...{ [chatMarkup.onlineSearchAttr]: true }}
              hidden
            />
            <div class="queue-sheet-empty" {...{ [chatMarkup.onlineEmptyAttr]: true }} hidden>
              <IconUserCircle size={36} />
              <strong>Nobody is online</strong>
              <span>Players appear here when they connect.</span>
            </div>
            <p
              class="online-no-match"
              {...{ [chatMarkup.onlineNoMatchAttr]: true }}
              role="status"
              hidden
            ></p>
          </div>
          <OnlinePlayerList />
        </div>

        <div class="tab-content" id={chatMarkup.chatTabId} style="display:none">
          <Chat user={props.user} />
        </div>
      </div>
    </>
  )
}
