// Umami's click tracker turns a click on <a data-umami-event> into `location.href = href`, a full
// page load that bypasses hx-boost and drops the websocket. Window capture runs before Umami's
// document listener, so track boosted links here and hide the attribute from Umami for this click.
window.addEventListener(
  'click',
  event => {
    if (!window.umami || event.ctrlKey || event.shiftKey || event.metaKey || event.button !== 0) {
      return
    }

    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-umami-event]')
    if (
      link?.origin !== location.origin ||
      link.target === '_blank' ||
      link.closest('[hx-boost]')?.getAttribute('hx-boost') !== 'true'
    ) {
      return
    }

    const name = link.dataset['umamiEvent']!
    const data = Object.fromEntries(
      link
        .getAttributeNames()
        .filter(attr => attr.startsWith('data-umami-event-'))
        .map(attr => [attr.slice('data-umami-event-'.length), link.getAttribute(attr)]),
    )
    window.umami.track(name, data)
    link.removeAttribute('data-umami-event')
    setTimeout(() => {
      link.setAttribute('data-umami-event', name)
    })
  },
  true,
)
