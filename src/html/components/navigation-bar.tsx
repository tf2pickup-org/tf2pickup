import { requestContext } from '@fastify/request-context'
import { GamesLink } from './games-link'
import {
  IconBrandDiscord,
  IconChartPie,
  IconCrown,
  IconHeart,
  IconLogout,
  IconMenu2,
  IconMessageCircle,
  IconSettings,
  IconUserCircle,
  IconX,
} from './icons'
import { IconBrandSteam } from './icons/icon-brand-steam'
import { Profile } from './profile'
import Html from '@kitajs/html'
import { configuration } from '../../configuration'
import { environment } from '../../environment'
import { playerAvatarUrl } from '../../shared/player-avatar-url'
import { isCurrentPage } from '../is-current-page'
import { chatMarkup } from '../../queues/views/html/chat-markup'

export function NavigationBar(props: { wide?: boolean; queueOnlineCount?: JSX.Element } = {}) {
  const user = requestContext.get('user')
  const queueHeader = props.queueOnlineCount !== undefined
  const menuToggle = (
    <button
      class="p-3 text-zinc-200 lg:hidden"
      id="toggle-nav-menu"
      aria-label="Toggle menu"
      aria-controls="nav-menu"
      aria-expanded="false"
    >
      <span id="nav-menu-icon-open">
        <IconMenu2 size={28} />
      </span>
      <span id="nav-menu-icon-close" class="hidden">
        <IconX size={28} />
      </span>
    </button>
  )
  return (
    <nav
      class={[
        'relative flex flex-row justify-center lg:min-h-[95px]',
        queueHeader ? 'min-h-14' : 'min-h-16',
        props.wide ? 'nav-wide' : '',
        queueHeader && 'nav-queue',
      ]}
    >
      <div
        class={[
          'nav-wide-inner flex flex-row items-center',
          props.wide ? 'w-full px-4' : 'container px-2 lg:px-0',
        ]}
      >
        {!queueHeader && menuToggle}
        <a href="/" class={['self-center', !props.wide && 'lg:mx-1']}>
          <img
            alt={`${environment.WEBSITE_NAME} logo`}
            src="/logo.png"
            height="120"
            class="h-[32px] lg:h-[44px]"
          />
        </a>

        {queueHeader && (
          <div class="ml-auto flex items-center lg:hidden">
            <button
              type="button"
              class="queue-header-action relative"
              aria-label="Open chat"
              aria-haspopup="dialog"
              aria-controls={chatMarkup.sheetId}
              aria-expanded="false"
              {...{ [chatMarkup.openerAttr]: chatMarkup.chatOpener }}
              data-umami-event="chat-sheet-open"
              data-umami-event-tab="chat"
            >
              <IconMessageCircle size={24} />
              <span class="queue-chat-badge" {...{ [chatMarkup.badgeAttr]: true }} hidden></span>
            </button>
            <button
              type="button"
              class="queue-header-action"
              aria-haspopup="dialog"
              aria-controls={chatMarkup.sheetId}
              aria-expanded="false"
              {...{ [chatMarkup.openerAttr]: 'online' }}
              data-umami-event="online-sheet-open"
              data-umami-event-tab="online"
            >
              <IconUserCircle size={24} />
              <span class="sr-only">Online players</span>
              {props.queueOnlineCount as 'safe'}
            </button>
            {menuToggle}
          </div>
        )}

        <div
          id="nav-menu"
          class={[
            'hidden flex-row items-center gap-5 font-medium max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0',
            queueHeader ? 'max-lg:top-14' : 'max-lg:top-16',
            'max-lg:z-40 max-lg:flex-col max-lg:items-stretch max-lg:overflow-y-auto max-lg:bg-zinc-950 max-lg:py-4 lg:ml-auto lg:flex',
          ]}
        >
          {queueHeader && (
            <div class="px-4 pb-3 lg:hidden">
              {user ? (
                <a
                  href={`/players/${user.player.steamId}`}
                  class="flex min-h-11 items-center gap-3"
                  preload="mousedown"
                >
                  <img
                    src={playerAvatarUrl(user.player.avatar, 'medium')}
                    class="size-9 rounded"
                    alt=""
                  />
                  <span class="truncate font-bold" safe>
                    {user.player.name}
                  </span>
                </a>
              ) : (
                <SteamButton showMobileLabel />
              )}
            </div>
          )}
          <Menu wide={props.wide === true} />
        </div>

        <div class={[props.wide ? 'ml-auto' : 'ml-auto lg:ml-3', queueHeader && 'max-lg:hidden']}>
          {user ? (
            <>
              {!queueHeader && (
                <a
                  href={`/players/${user.player.steamId}`}
                  class="block p-1 lg:hidden"
                  aria-label="My profile"
                  preload="mousedown"
                >
                  <img
                    src={playerAvatarUrl(user.player.avatar, 'medium')}
                    width="64"
                    class="h-[36px] w-[36px] rounded-[3px]"
                    alt={`${user.player.name}'s avatar`}
                  />
                </a>
              )}
              <div class="max-lg:hidden">
                <Profile {...user.player} />
              </div>
            </>
          ) : (
            <SteamButton />
          )}
        </div>
      </div>
      <script>{`
        {
          const menu = document.getElementById('nav-menu');
          const button = document.getElementById('toggle-nav-menu');
          const openIcon = document.getElementById('nav-menu-icon-open');
          const closeIcon = document.getElementById('nav-menu-icon-close');
          const nav = button.closest('nav');
          button.addEventListener('click', () => {
            const open = menu.style.display === 'flex';
            menu.style.display = open ? '' : 'flex';
            button.setAttribute('aria-expanded', String(!open));
            openIcon.classList.toggle('hidden', !open);
            closeIcon.classList.toggle('hidden', open);
            nav.classList.toggle('max-lg:bg-zinc-950', !open);
          });
        }
      `}</script>
    </nav>
  )
}

async function Menu(props: { wide: boolean }) {
  const user = requestContext.get('user')
  const discordInvite = await configuration.get('misc.discord_invite_link')

  return (
    <div
      class={[
        'flex flex-col gap-[10px] px-4 lg:flex-row lg:items-center',
        props.wide ? 'lg:px-[11px]' : 'lg:px-0',
      ]}
    >
      <GamesLink />
      <MenuItem href="/players">Players</MenuItem>
      <MenuItem href="/rules">Rules</MenuItem>

      <MenuItem href="/hall-of-fame">
        <IconCrown />
        HOF
      </MenuItem>

      <MenuItem href="/statistics">
        <IconChartPie />
        Stats
      </MenuItem>

      <div class="nav-menu-spacer hidden w-8 xl:block" />
      <div class="my-2 h-px bg-zinc-800 lg:hidden" />

      <div class="flex flex-row items-center gap-7 p-3 lg:contents">
        {discordInvite !== null && (
          <a
            href={discordInvite}
            class="text-zinc-200 hover:text-slate-200 lg:hidden xl:inline-block"
            target="_blank"
            data-umami-event="social-discord"
          >
            <IconBrandDiscord size={32} class="max-lg:h-6 max-lg:w-6" />
            <span class="tooltip whitespace-nowrap" data-placement="bottom">
              Join us on Discord!
            </span>
          </a>
        )}

        <a
          href="https://ko-fi.com/tf2pickuporg"
          class="text-zinc-200 hover:text-slate-200 lg:hidden xl:inline-block"
          target="_blank"
          data-umami-event="social-kofi"
        >
          <IconHeart size={32} class="max-lg:h-6 max-lg:w-6" />
          <span class="tooltip whitespace-nowrap" data-placement="bottom">
            Support us on Ko-fi!
          </span>
        </a>

        {!!user && (
          <>
            <a href="/settings" class="text-zinc-200 lg:hidden" aria-label="Settings">
              <IconSettings size={24} />
            </a>
            <a
              href="/auth/sign-out"
              class="text-crimson-600 lg:hidden"
              aria-label="Sign out"
              data-umami-event="logout"
              hx-boost="false"
            >
              <IconLogout size={24} />
            </a>
          </>
        )}
      </div>
    </div>
  )
}

function MenuItem({ href, children }: Html.PropsWithChildren<{ href: string }>) {
  return (
    <a
      href={href}
      class="nav-menu-item"
      aria-current={isCurrentPage(href) ? 'page' : undefined}
      preload="mousedown"
    >
      {children}
    </a>
  )
}

function SteamButton(props: { showMobileLabel?: boolean } = {}) {
  return (
    <a
      href="/auth/steam"
      class="nav-steam-button max-lg:p-2"
      hx-boost="false"
      data-umami-event="login-steam"
    >
      <span class={props.showMobileLabel ? undefined : 'max-lg:hidden'}>Sign in through Steam</span>
      <div class="icon">
        <IconBrandSteam />
      </div>
    </a>
  )
}
