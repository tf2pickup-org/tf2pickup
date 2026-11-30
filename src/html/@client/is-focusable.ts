export function isFocusable(element: Element | null): element is HTMLElement {
  return (
    element instanceof HTMLElement &&
    element.offsetParent !== null &&
    !element.matches(':disabled') &&
    getComputedStyle(element).visibility === 'visible'
  )
}
