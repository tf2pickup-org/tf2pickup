import { secondsToMilliseconds } from 'date-fns'
import { formatCountdown } from '../../shared/format-countdown.js'
import { formatSecondsCountdown } from '../../shared/format-seconds-countdown.js'
import htmx from './htmx.js'

const attrName = 'data-countdown'

interface HtmxNodeInternalData {
  countdownInterval?: ReturnType<typeof setInterval>
}

let api: {
  getInternalData: (elt: Element) => HtmxNodeInternalData
}

function maybeInit(element: Element) {
  if (!(element instanceof HTMLElement)) return
  if (!element.hasAttribute(attrName)) return

  const internalData = api.getInternalData(element)
  if (internalData.countdownInterval !== undefined) return

  const initialMs = Number(element.getAttribute(attrName))
  const startedAt = Date.now()
  internalData.countdownInterval = setInterval(() => {
    const ms = Math.max(initialMs - (Date.now() - startedAt), 0)
    element.textContent =
      element.dataset['countdownUnit'] === 'seconds'
        ? formatSecondsCountdown(ms)
        : formatCountdown(ms)
    if (ms <= 0) {
      clearInterval(internalData.countdownInterval)
      delete internalData.countdownInterval
    }
  }, secondsToMilliseconds(1))
}

htmx.defineExtension('countdown', {
  init: apiRef => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    api = apiRef
  },
  onEvent: (name: string, evt: Event | CustomEvent) => {
    switch (name) {
      case 'htmx:afterProcessNode': {
        const element = (evt as CustomEvent<{ elt: Element }>).detail.elt
        maybeInit(element)
        element.querySelectorAll(`[${attrName}]`).forEach(maybeInit)
        break
      }
      case 'htmx:beforeCleanupElement': {
        const element = (evt as CustomEvent<{ elt: Element }>).detail.elt
        const internalData = api.getInternalData(element)
        if (internalData.countdownInterval !== undefined) {
          clearInterval(internalData.countdownInterval)
          delete internalData.countdownInterval
        }
        break
      }
    }
    return true
  },
})
