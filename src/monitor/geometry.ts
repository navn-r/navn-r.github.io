const width = 1230
const height = 1238
export const viewBox = `0 0 ${width} ${height}`
export const filterBounds = { x: 0, y: 0, width: '100%', height: '100%' }
export const glass = { x: 114, y: 114, width: 1002, height: 752, rx: 19 }
export const lamp = { cx: 874, cy: 991, r: 6.2 }

function percent(value: number, total: number) {
  return `${(value / total) * 100}%`
}

function bounds(x: number, y: number, w: number, h: number) {
  return {
    left: percent(x, width),
    top: percent(y, height),
    width: percent(w, width),
    height: percent(h, height),
  }
}

export const lampStyle = bounds(lamp.cx - lamp.r, lamp.cy - lamp.r, lamp.r * 2, lamp.r * 2)

export const glassStyle = {
  ...bounds(glass.x, glass.y, glass.width, glass.height),
  borderRadius: `${percent(glass.rx, glass.width)} / ${percent(glass.rx, glass.height)}`,
}

const caseWidthMm = 15.9 * 25.4
const caseHeightMm = 16 * 25.4
const screenWidthMm = 312
const screenHeightMm = 234

const rasterHeight = (screenHeightMm / caseHeightMm) * height

export const rasterStyle = {
  '--screen-width': `calc(${(screenWidthMm / caseWidthMm) * 100} * var(--unit))`,
  marginTop: percent(glass.y + (glass.height - rasterHeight) / 2, width),
  '--tube': `calc(${(rasterHeight / width) * 100} * var(--unit))`,
  '--rim-inset': (0.021 * width) / rasterHeight,
}
