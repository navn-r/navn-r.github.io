export function observeOverflow(monitor: HTMLElement | null) {
  const raster = monitor?.querySelector<HTMLElement>('[data-raster]')
  const screen = monitor?.querySelector<HTMLElement>('[data-screen]')
  if (!monitor || !raster || !screen) return

  const observer = new ResizeObserver(() => {
    const overflow = Math.max(0, raster.offsetHeight - screen.offsetHeight)
    monitor.style.setProperty('--overhang', `${overflow}px`)
    monitor.toggleAttribute('data-contained', overflow === 0)
  })
  observer.observe(raster)
  observer.observe(screen)
  return () => observer.disconnect()
}
