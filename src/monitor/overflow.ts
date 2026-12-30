const liftDistance = 32
const settleDelay = 120
const referenceTubeHeight = 426

function observeZoom(monitor: HTMLElement) {
  const viewport = window.visualViewport
  if (!viewport || !CSS.supports('-webkit-touch-callout', 'none')) return

  let pinching = false
  let timer: number | undefined
  const update = () => {
    window.clearTimeout(timer)
    if (pinching || Math.abs(viewport.scale - 1) > 0.01) {
      monitor.toggleAttribute('data-zoomed', true)
    } else if (monitor.hasAttribute('data-zoomed')) {
      timer = window.setTimeout(() => monitor.removeAttribute('data-zoomed'), settleDelay)
    }
  }
  const gestures = ['gesturestart', 'gestureend', 'touchcancel', 'pageshow']
  const onGesture = (event: Event) => {
    pinching = event.type === 'gesturestart'
    update()
  }
  update()
  for (const type of gestures) window.addEventListener(type, onGesture, { passive: true })
  viewport.addEventListener('resize', update)
  return () => {
    window.clearTimeout(timer)
    for (const type of gestures) window.removeEventListener(type, onGesture)
    viewport.removeEventListener('resize', update)
  }
}

export function observeOverflow(monitor: HTMLElement | null) {
  const raster = monitor?.querySelector<HTMLElement>('[data-raster]')
  const screen = monitor?.querySelector<HTMLElement>('[data-screen]')
  if (!monitor || !raster || !screen || !window.ResizeObserver) return

  const contact = monitor.querySelector('[data-contact]')
  const band = monitor.querySelector('[data-band]')
  const bend = monitor.querySelector('[data-bend]')
  const flat = monitor.querySelector('[data-flat]')
  const emission = monitor.querySelector('[data-emission]')
  const glow = monitor.querySelector('[data-glow]')
  const blurs = monitor.querySelectorAll<SVGFEGaussianBlurElement>('[data-blur]')
  const rimInset = Number(raster.style.getPropertyValue('--rim-inset'))
  let pageHeight = 0
  let screenHeight = 0
  let lift = -1
  let tube = 0
  let timer: number | undefined

  const lightGlass = () => {
    const lip = tube * (1 - rimInset * lift)
    const height = lip + 0.12 - 0.036 * lift
    emission?.setAttribute('height', String(height))
    glow?.setAttribute('height', String(height + 0.03))
    const scale = Math.max(1, referenceTubeHeight / screenHeight)
    for (const node of blurs) {
      const radius = Number(node.dataset.blur)
      const x = Math.fround(radius / 800) * scale
      const y = Math.fround(radius / 600) * scale * tube
      node.setAttribute('stdDeviation', `${x} ${y}`)
    }
    monitor.dataset.glass = 'lit'
    timer = undefined
  }

  const observer = new ResizeObserver((entries) => {
    const initial = !tube
    for (const { target, contentRect } of entries) {
      if (target === raster) pageHeight = contentRect.height
      else screenHeight = contentRect.height
    }
    if (!pageHeight || !screenHeight) return

    const previousLift = lift
    lift = Math.min(1, Math.max(0, pageHeight - screenHeight) / liftDistance)
    tube = screenHeight / pageHeight
    if (lift !== previousLift) {
      monitor.style.setProperty('--lift', String(lift))
      monitor.toggleAttribute('data-contained', lift === 0)
    }
    if (lift > 0) {
      const offset = tube * rimInset * (1 - lift)
      const bandStart = tube * 0.89
      if (lift < 1 || previousLift < 1) contact?.setAttribute('y', String(offset))
      band?.setAttribute('y', String(bandStart + offset))
      band?.setAttribute('height', String(tube * 0.13))
      bend?.setAttribute('y', String(bandStart - tube * 0.035))
      flat?.setAttribute('height', String(bandStart))
    }

    if (initial) {
      lightGlass()
    } else {
      if (timer === undefined) monitor.dataset.glass = 'resizing'
      window.clearTimeout(timer)
      timer = window.setTimeout(lightGlass, settleDelay)
    }
  })
  observer.observe(raster)
  observer.observe(screen)
  const stopZoom = observeZoom(monitor)
  return () => {
    stopZoom?.()
    window.clearTimeout(timer)
    observer.disconnect()
  }
}
