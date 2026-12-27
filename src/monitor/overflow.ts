const liftDistance = 32

export function observeOverflow(monitor: HTMLElement | null) {
  const raster = monitor?.querySelector<HTMLElement>('[data-raster]')
  const screen = monitor?.querySelector<HTMLElement>('[data-screen]')
  const contact = monitor?.querySelector('[data-contact]')
  if (!monitor || !raster || !screen) return

  const rimInset = Number(raster.style.getPropertyValue('--rim-inset'))
  let pageHeight = 0
  let screenHeight = 0
  const observer = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      if (target === raster) pageHeight = contentRect.height
      else screenHeight = contentRect.height
    }
    const lift = Math.min(1, Math.max(0, pageHeight - screenHeight) / liftDistance)
    const offset = pageHeight ? (screenHeight * rimInset * (1 - lift)) / pageHeight : 0
    contact?.setAttribute('y', String(offset))
    monitor.style.setProperty('--lift', String(lift))
    monitor.toggleAttribute('data-contained', lift === 0)
    monitor.toggleAttribute('data-lifting', lift > 0 && lift < 1)
  })
  observer.observe(raster)
  observer.observe(screen)
  return () => observer.disconnect()
}
