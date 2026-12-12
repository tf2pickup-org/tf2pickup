import { resolve } from 'node:path'
import type { PlayerModel } from '../../database/models/player.model'
import { IconLogout, IconSettings, IconSettingsFilled, IconUserCircle } from './icons'
import type { PickDeep } from 'type-fest'
import { playerAvatarUrl } from '../../shared/player-avatar-url'
import { embed } from '../embed'

export async function Profile(player: PickDeep<PlayerModel, 'steamId' | 'name' | 'avatar.medium'>) {
  const safeCss = await embed(resolve(import.meta.dirname, 'profile.css'))
  return (
    <>
      <style type="text/css">{safeCss}</style>
      <div class="relative" id="profile">
        <button class="nav-profile-button" id="open-profile-menu-button">
          <img
            src={playerAvatarUrl(player.avatar, 'medium')}
            width="64"
            class="h-[42px] w-[42px] rounded-[3px]"
            alt=""
          />
          <span class="grow overflow-hidden text-2xl text-ellipsis whitespace-nowrap" safe>
            {player.name}
          </span>
          <div class="relative" id="profile-menu-icon-wrapper">
            <div id="profile-menu-icon">
              <IconSettings />
            </div>
            <div class="absolute top-0 right-0 bottom-0 left-0" id="profile-menu-icon-overlay">
              <IconSettingsFilled size={24} />
            </div>
          </div>
        </button>

        <div
          id="profile-menu"
          class="absolute z-50 mt-2 w-[300px] origin-top rounded-[10px] bg-zinc-950 p-2 drop-shadow-xl"
        >
          <div class="flex flex-col gap-1 text-zinc-200">
            <a href={`/players/${player.steamId}`} class="profile-menu-item" preload="mousedown">
              <IconUserCircle />
              <span>My profile</span>
            </a>
            <div class="profile-menu-divider" />
            <a href="/settings" class="profile-menu-item" preload="mousedown">
              <IconSettings />
              <span>Settings</span>
            </a>
            <div class="profile-menu-divider" />
            <a
              href="/auth/sign-out"
              class="profile-menu-item"
              data-variant="accent"
              data-umami-event="logout"
              hx-boost="false"
            >
              <IconLogout />
              <span>Sign out</span>
            </a>
          </div>
        </div>
      </div>
      <script type="module">{`
        const profile = document.getElementById('profile');
        const trigger = document.getElementById('open-profile-menu-button');
        trigger.addEventListener('click', event => {
          event.preventDefault();
          if (profile.dataset.open !== undefined) return;

          profile.dataset.open = '';
          const controller = new AbortController();
          const { signal } = controller;
          const closeProfileMenu = () => {
            delete profile.dataset.open;
            controller.abort();
          };
          document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
              closeProfileMenu();
              trigger.focus();
            }
          }, { signal });
          setTimeout(() => document.body.addEventListener('click', closeProfileMenu, { signal }));
        });
      `}</script>
    </>
  )
}
