// The mention anchor formatBody() writes into chat_messages.body. It is persisted: changing
// either value breaks highlighting and account-deletion anonymization of existing chat history.
export const storedMention = {
  className: 'mention',
  hrefPrefix: '/players/',
} as const
