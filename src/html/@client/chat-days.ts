import htmx from './htmx'

// Every live chat message arrives in a day group of its own. Fold it into the group already
// shown for that day, or move it to where its day belongs, so delivery order never matters.
htmx.onLoad(day => {
  if (!(day instanceof HTMLElement) || !day.matches('#chat-message-list > .chat-day')) return

  const list = day.parentElement!
  const existing = [...list.children].find(other => other !== day && other.id === day.id)
  if (existing) {
    existing
      .querySelector('.chat-date-separator')!
      .replaceWith(day.querySelector('.chat-date-separator')!)
    const messages = existing.querySelector('.chat-day-messages')!
    day.querySelectorAll<HTMLElement>('.chat-message').forEach(message => {
      if ([...messages.children].some(other => other.id === message.id)) return
      const older = [...messages.children].find(
        other => Number((other as HTMLElement).dataset['at']) < Number(message.dataset['at']),
      )
      messages.insertBefore(message, older ?? null)
    })
    day.remove()
  } else {
    // ponytail: chat-day-<yyyy-MM-dd> ids sort chronologically; the history loader has no id,
    // so it stays last
    const older = [...list.children].find(other => other !== day && other.id < day.id)
    list.insertBefore(day, older ?? null)
  }
})
