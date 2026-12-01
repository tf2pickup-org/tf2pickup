// The ids, classes and attributes the queue chat and sheet views render and the browser
// scripts in src/html/@client read back. Both sides import from here, so renaming one is a
// compile error instead of a silently dead selector. Keep it free of server-only imports:
// esbuild bundles it into the client.
export const chatMarkup = {
  chatId: 'chat',
  chatAttr: 'data-queue-chat',
  adminAttr: 'data-is-admin',
  chatTabId: 'tab-chat',
  onlineTabId: 'tab-online-player-list',
  messageListId: 'chat-message-list',
  newMessagesAttr: 'data-chat-new-messages',
  composerInputAttr: 'data-chat-composer-input',

  dayClass: 'chat-day',
  dayIdPrefix: 'chat-day-',
  dateSeparatorClass: 'chat-date-separator',
  dayMessagesClass: 'chat-day-messages',

  messageClass: 'chat-message',
  messageIdPrefix: 'msg-',
  sentAtAttr: 'data-at',
  liveAttr: 'data-chat-live',
  deleteButtonClass: 'delete-btn',

  mentionClass: 'mention',
  mentionMeClass: 'mention-me',
  playerHrefPrefix: '/players/',

  sheetId: 'queue-sheet',
  sheetAttr: 'data-queue-sheet',
  viewerAttr: 'data-viewer',
  openAttr: 'data-open',
  scrimAttr: 'data-queue-sheet-scrim',
  handleAttr: 'data-queue-sheet-handle',
  closeAttr: 'data-queue-sheet-close',
  openerAttr: 'data-queue-sheet-open',
  chatOpener: 'chat',
  unreadCountAttr: 'data-chat-unread-count',
  badgeAttr: 'data-chat-badge',
  badgeMentionAttr: 'data-mention',

  onlineListId: 'online-player-list',
  onlineSearchAttr: 'data-online-search',
  onlineEmptyAttr: 'data-online-empty',
  onlineNoMatchAttr: 'data-online-no-match',
  onlineNameClass: 'online-name',
  onlineYouClass: 'online-you',
} as const
