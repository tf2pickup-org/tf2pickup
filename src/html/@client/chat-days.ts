import htmx from './htmx'

// Every live chat message arrives in a day group of its own. Fold it into the group already
// shown for that day, or move it to where its day belongs, so delivery order never matters.
htmx.onLoad(day => {
  if (!(day instanceof HTMLElement) || !day.matches('#chat-message-list > .chat-day')) return

  const list = day.parentElement!
  const existing = [...list.children].find(other => other !== day && other.id === day.id)
  if (existing) {
    const messages = existing.querySelector('.chat-day-messages')!
    day.querySelectorAll('.chat-message').forEach(message => {
      insertNewestFirst(messages, message)
    })
    day.remove()
  } else {
    insertNewestFirst(list, day)
  }
})

// ponytail: ids (chat-day-<yyyy-MM-dd>, msg-<ObjectId>) sort chronologically; the history
// loader has no id, so it stays last
function insertNewestFirst(container: Element, element: Element) {
  const older = [...container.children].find(other => other !== element && other.id < element.id)
  container.insertBefore(element, older ?? null)
}
