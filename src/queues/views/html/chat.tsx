import Html from '@kitajs/html'
import { format, isSameDay, isToday, isYesterday, max } from 'date-fns'
import type { WithId } from 'mongodb'
import { chat } from '../../../chat'
import type {
  ChatMessageAuthor,
  ChatMessageModel,
} from '../../../database/models/chat-message.model'
import {
  IconLoader3,
  IconLock,
  IconMessageCircle,
  IconSend2,
  IconX,
} from '../../../html/components/icons'
import { players } from '../../../players'
import type { User } from '../../../auth/types/user'
import { PlayerRole } from '../../../database/models/player.model'
import { DeletedUser } from '../../../html/components/deleted-user'
import { isDeletedUser } from '../../../shared/types/steam-id-64'
import { chatMarkup } from './chat-markup'

export async function Chat(props: { user?: User | undefined }) {
  const isAdmin = props.user?.player.roles.includes(PlayerRole.admin) ?? false
  const mutes = props.user
    ? players.restrictions.active(
        await players.bySteamId(props.user.player.steamId, ['chatMutes']),
        'chatMute',
      )
    : []
  const mutedUntil = mutes.length ? max(mutes.map(mute => mute.end)) : undefined
  return (
    <div
      class="chat"
      id={chatMarkup.chatId}
      {...{ [chatMarkup.chatAttr]: true, [chatMarkup.adminAttr]: isAdmin ? '' : undefined }}
    >
      {props.user ? (
        <>
          <ChatMessages />
          <button
            class="chat-new-messages lg:hidden"
            type="button"
            {...{ [chatMarkup.newMessagesAttr]: true }}
            hidden
          ></button>
          <ChatPrompt mutedUntil={mutedUntil} />
        </>
      ) : (
        <ChatLogInPrompt />
      )}
    </div>
  )
}

async function ChatLogInPrompt() {
  return (
    <>
      <div class="queue-sheet-empty lg:hidden">
        <IconLock size={36} />
        <strong>Sign in to see the chat</strong>
        <a
          href="/auth/steam"
          class="nav-steam-button"
          hx-boost="false"
          data-umami-event="login-steam"
        >
          Sign in through Steam
        </a>
      </div>
      <div class="flex flex-1 flex-col items-center max-lg:hidden">
        <p class="text-zinc-400">
          You need to{' '}
          <a href="/auth/steam" hx-boost="false" data-umami-event="login-steam">
            sign in
          </a>{' '}
          to see the chat.
        </p>
      </div>
    </>
  )
}

export async function ChatMessages() {
  return (
    <div class="message-list" id={chatMarkup.messageListId}>
      <ChatMessageList messages={await chat.getSnapshot()} />
      <div class="queue-sheet-empty chat-empty lg:hidden">
        <IconMessageCircle size={36} />
        <strong>No messages yet</strong>
        <span>Start the conversation with a message.</span>
      </div>
    </div>
  )
}

function formatChatDateLabel(date: Date): string {
  if (isToday(date)) {
    return 'Today'
  }

  if (isYesterday(date)) {
    return 'Yesterday'
  }

  return format(date, 'yyyy-MM-dd')
}

function ChatDateSeparator(props: { at: Date }) {
  const label = formatChatDateLabel(props.at)

  return (
    <div class={chatMarkup.dateSeparatorClass}>
      <span safe>{label}</span>
    </div>
  )
}

function chatDayId(date: Date) {
  return `${chatMarkup.dayIdPrefix}${format(date, 'yyyy-MM-dd')}`
}

function ChatDay(props: Html.PropsWithChildren<{ at: Date }>) {
  return (
    <div class={chatMarkup.dayClass} id={chatDayId(props.at)}>
      <ChatDateSeparator at={props.at} />
      <div class={chatMarkup.dayMessagesClass}>{props.children}</div>
    </div>
  )
}

function groupByDay(messages: WithId<ChatMessageModel>[]) {
  const days: WithId<ChatMessageModel>[][] = []
  for (const message of messages) {
    const day = days.at(-1)
    if (day && isSameDay(day[0]!.at, message.at)) {
      day.push(message)
    } else {
      days.push([message])
    }
  }
  return days
}

export function ChatMessageList(props: { messages: WithId<ChatMessageModel>[] }) {
  let trigger = <></>
  if (props.messages.length > 0) {
    trigger = (
      <div
        hx-get={`/chat?before=${props.messages[props.messages.length - 1]!.at.getTime()}`}
        hx-trigger="intersect once"
        hx-swap="outerHTML"
      >
        <IconLoader3 class="animate-spin text-zinc-400" />
      </div>
    )
  }

  return (
    <>
      {groupByDay(props.messages).map(day => (
        <ChatDay at={day[0]!.at}>
          {day.map(message => (
            <ChatMessage message={message} />
          ))}
        </ChatDay>
      ))}
      {trigger}
    </>
  )
}

ChatMessages.remove = function (messageId: string) {
  return <p id={`${chatMarkup.messageIdPrefix}${messageId}`} hx-swap-oob="delete"></p>
}

// The client folds the group into the one already shown for that day (see @client/chat-list.ts),
// so the message lands whatever order messages are delivered in.
ChatMessages.append = function (props: { message: WithId<ChatMessageModel> }) {
  return (
    <div id={chatMarkup.messageListId} hx-swap-oob="afterbegin">
      <ChatDay at={props.message.at}>
        <ChatMessage message={props.message} live />
      </ChatDay>
    </div>
  )
}

export function ChatPrompt(props: { mutedUntil?: Date | undefined }) {
  if (props.mutedUntil) {
    return (
      <div class="chat-prompt-container" id="chat-prompt-container">
        <div class="m-2 flex flex-row gap-2 max-lg:hidden">
          <input type="text" class="flex-1" placeholder="you are currently muted" disabled />
        </div>
        <div class="chat-composer lg:hidden">
          <div class="chat-composer-status">
            <IconLock size={18} />
            <span>
              You are muted until{' '}
              {
                format(
                  props.mutedUntil,
                  isToday(props.mutedUntil) ? 'HH:mm' : 'yyyy-MM-dd HH:mm',
                ) as 'safe'
              }
            </span>
          </div>
          <button type="button" class="chat-send" disabled aria-label="Send message">
            <IconSend2 />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div class="chat-prompt-container" id="chat-prompt-container">
      <div class="mention-completion" id="mention-completion" style="display: none;"></div>
      <form
        class="chat-composer flex flex-row gap-2 lg:m-2"
        id="chat-prompt"
        hx-post="/chat"
        hx-swap="none"
        hx-disabled-elt="find input[type='text'], find button"
        data-reset-on-success="input[type='text']"
        data-disable-when-offline
      >
        <input
          type="text"
          class="flex-1"
          placeholder="Send message..."
          name="message"
          autocomplete="off"
          {...{ [chatMarkup.composerInputAttr]: true }}
          aria-label="Write a message"
          required
        />
        <div class="chat-composer-status lg:hidden" role="status">
          <IconLock size={18} />
          <span>Reconnecting…</span>
        </div>
        <button class="chat-send text-zinc-200" type="submit">
          <IconSend2 />
          <span class="sr-only">Send message</span>
        </button>
      </form>
    </div>
  )
}

async function ChatMessage(props: { message: WithId<ChatMessageModel>; live?: boolean }) {
  const safeAt = format(props.message.at, 'HH:mm')
  const safeBody = props.message.body
  const messageId = props.message._id.toString()
  return (
    <p
      class={chatMarkup.messageClass}
      id={`${chatMarkup.messageIdPrefix}${messageId}`}
      {...{
        [chatMarkup.sentAtAttr]: props.message.at.getTime(),
        [chatMarkup.liveAttr]: props.live ? '' : undefined,
      }}
    >
      <span class="message-text">
        <span class="message-meta">
          <span class="at">{safeAt}</span> <ChatMessageAuthor author={props.message.author} />
          <span class="message-colon">:</span>
        </span>{' '}
        <span class="body">{safeBody}</span>
      </span>
      <button
        class={chatMarkup.deleteButtonClass}
        hx-delete={`/chat/${messageId}`}
        hx-target="closest p"
        hx-swap="delete"
        hx-confirm="Delete this message?"
        title="Delete message"
      >
        <IconX />
        <span class="delete-label">Delete message</span>
      </button>
    </p>
  )
}

function ChatMessageAuthor({ author }: { author: ChatMessageAuthor }) {
  if (isDeletedUser(author.steamId)) {
    return <DeletedUser class="author" />
  }
  return (
    <a
      href={`/players/${author.steamId}`}
      class={`author ${author.admin ? 'admin' : ''}`}
      preload="mousedown"
      safe
    >
      {author.name}
    </a>
  )
}
