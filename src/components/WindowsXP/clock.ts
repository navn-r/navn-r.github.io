export function startClock(clock: Element | null) {
  if (!clock) return

  let timer: number

  const update = () => {
    window.clearTimeout(timer)
    if (document.hidden) return

    const now = new Date()
    clock.textContent = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    timer = window.setTimeout(update, 60_000 - (now.getTime() % 60_000))
  }

  update()
  document.addEventListener('visibilitychange', update)
  return () => {
    window.clearTimeout(timer)
    document.removeEventListener('visibilitychange', update)
  }
}
