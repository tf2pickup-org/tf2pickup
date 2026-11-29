import htmx from './htmx.js'
import { onLoadWithAttr } from './on-load-with-attr.js'

const root = document.createElement('div')
const attrName = 'data-disable-when-offline'
let online = navigator.onLine

htmx.on('htmx:wsOpen', () => {
  online = true
  root.dispatchEvent(new Event('onlinestatechange'))
})
htmx.on('htmx:wsClose', () => {
  online = false
  root.dispatchEvent(new Event('onlinestatechange'))
})

function init(element: HTMLElement) {
  function update() {
    element.toggleAttribute('data-offline', !online)
    element.querySelectorAll('button').forEach(button => {
      button.disabled = !online || button.dataset['initiallyDisabled'] === 'true'
    })
  }

  element.querySelectorAll('button').forEach(button => {
    button.dataset['initiallyDisabled'] = button.disabled.toString()
  })

  root.addEventListener('onlinestatechange', update)
  update()
}

onLoadWithAttr(attrName, init)
