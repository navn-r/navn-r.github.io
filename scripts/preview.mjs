import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  browser = await chromium.launch({ channel: process.platform === 'darwin' ? 'chrome' : undefined })
  const page = await browser.newPage({
    viewport: { width: 1344, height: 786 },
    deviceScaleFactor: 1.5,
    reducedMotion: 'reduce',
  })
  await page.clock.setFixedTime(new Date(2001, 9, 16, 22, 16))
  const url = server.resolvedUrls.local[0]
  await page.setContent(`
    <style>
      body { display: flex; margin: 0; background: #0e0f12 }
      iframe { border: 0; height: 100vh; mask-image: linear-gradient(90deg, transparent, black 4% 96%, transparent) }
    </style>
    <iframe width="800" src="${url}"></iframe>
    <iframe width="493" src="${url}"></iframe>
  `)
  for (const frame of page.mainFrame().childFrames()) {
    await frame.evaluate(() => document.fonts.ready)
    await frame.locator('[data-glass="lit"]').waitFor()
  }
  await page.screenshot({ path: 'dist/preview.png' })
} finally {
  await browser?.close()
  await server.close()
}
